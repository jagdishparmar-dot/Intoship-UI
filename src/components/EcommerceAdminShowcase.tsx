import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Box,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  CreditCard,
  Download,
  Eye,
  Globe,
  Layers,
  Package,
  Printer,
  Radio,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingBag,
  TrendingDown,
  TrendingUp,
  Truck,
  X,
  XCircle,
} from 'lucide-react';
import {
  CATEGORY_SALES,
  CHANNEL_MIX,
  COHORT_MATRIX,
  CONVERSION_FUNNEL,
  INITIAL_ECOMMERCE_ORDERS,
  INITIAL_INVENTORY_ALERTS,
  ORDER_HEATMAP,
  REGION_LABELS,
  REGION_MULTIPLIER,
  REVENUE_SERIES,
  STORE_EVENTS,
  TOP_PRODUCTS,
  type DateWindow,
  type EcommerceOrder,
  type InventoryAlertItem,
  type OrderStatus,
  type SalesChannel,
  type StoreRegion,
  type TopProductItem,
} from '../data/ecommerceData';
import type { ColorThemeId } from '../data/showcaseData';

interface EcommerceAdminShowcaseProps {
  colorTheme: ColorThemeId;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

type ChartMetric = 'revenue' | 'orders' | 'margin';
type TableStateMode = 'populated' | 'loading' | 'empty';
type OrderSortKey = 'id' | 'itemsCount' | 'total';
type SortDir = 'asc' | 'desc';

const HEATMAP_HOURS = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'];

function formatCurrency(value: number, compact = false): string {
  if (compact && value >= 1000) {
    return `$${(value / 1000).toFixed(value >= 100000 ? 0 : 1)}k`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
}

export function EcommerceAdminShowcase({ colorTheme, onNotify }: EcommerceAdminShowcaseProps) {
  // Workspace scope controls
  const [region, setRegion] = useState<StoreRegion>('all');
  const [dateWindow, setDateWindow] = useState<DateWindow>('7d');
  const [comparePrior, setComparePrior] = useState(true);

  // Main revenue/orders/margin chart state
  const [chartMetric, setChartMetric] = useState<ChartMetric>('revenue');
  const [hoveredChartIdx, setHoveredChartIdx] = useState<number | null>(null);

  // Channel mix donut hover
  const [hoveredChannelId, setHoveredChannelId] = useState<string | null>(null);

  // Order cadence heatmap hover
  const [hoveredHeat, setHoveredHeat] = useState<{ day: string; hour: string; count: number } | null>(null);

  // Live mutable inventory alerts state
  const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlertItem[]>(INITIAL_INVENTORY_ALERTS);
  const [reorderedSkus, setReorderedSkus] = useState<string[]>([]);

  // Orders management table state
  const [orders, setOrders] = useState<EcommerceOrder[]>(INITIAL_ECOMMERCE_ORDERS);
  const [tableState, setTableState] = useState<TableStateMode>('populated');
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [channelFilter, setChannelFilter] = useState<'All' | SalesChannel>('All');
  const [sortKey, setSortKey] = useState<OrderSortKey>('id');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>(['ORD-94820']);
  const [orderPage, setOrderPage] = useState(1);
  const [inspectedOrder, setInspectedOrder] = useState<EcommerceOrder | null>(null);
  const ordersPerPage = 5;

  const mult = REGION_MULTIPLIER[region];

  // Scaled time series
  const series = useMemo(() => {
    return REVENUE_SERIES[dateWindow].map((pt) => ({
      label: pt.label,
      revenue: Math.round(pt.revenue * mult),
      priorRevenue: Math.round(pt.priorRevenue * mult),
      orders: Math.max(1, Math.round(pt.orders * mult)),
      priorOrders: Math.max(1, Math.round(pt.priorOrders * mult)),
      marginPct: pt.marginPct,
    }));
  }, [dateWindow, mult]);

  // Derived KPI metrics
  const kpiSummary = useMemo(() => {
    const totalRevenue = series.reduce((sum, p) => sum + p.revenue, 0);
    const totalPriorRev = series.reduce((sum, p) => sum + p.priorRevenue, 0);
    const totalOrders = series.reduce((sum, p) => sum + p.orders, 0);
    const totalPriorOrders = series.reduce((sum, p) => sum + p.priorOrders, 0);

    const revDelta = ((totalRevenue - totalPriorRev) / Math.max(1, totalPriorRev)) * 100;
    const ordDelta = ((totalOrders - totalPriorOrders) / Math.max(1, totalPriorOrders)) * 100;

    const aov = totalRevenue / Math.max(1, totalOrders);
    const priorAov = totalPriorRev / Math.max(1, totalPriorOrders);
    const aovDelta = ((aov - priorAov) / Math.max(1, priorAov)) * 100;

    const refundRate = region === 'apac' ? 1.18 : region === 'eu' ? 1.34 : region === 'na' ? 1.56 : 1.42;

    return [
      {
        id: 'gmv',
        label: 'Gross Merchandise Value',
        value: formatCurrency(totalRevenue),
        delta: `${revDelta >= 0 ? '+' : ''}${revDelta.toFixed(1)}% vs prior`,
        positive: revDelta >= 0,
        points: '0,22 16,19 32,20 48,13 64,9 80,4',
      },
      {
        id: 'orders',
        label: 'Paid Orders',
        value: totalOrders.toLocaleString(),
        delta: `${ordDelta >= 0 ? '+' : ''}${ordDelta.toFixed(1)}% order volume`,
        positive: ordDelta >= 0,
        points: '0,23 16,20 32,16 48,17 64,10 80,6',
      },
      {
        id: 'aov',
        label: 'Average Order Value',
        value: formatCurrency(aov),
        delta: `${aovDelta >= 0 ? '+' : ''}${aovDelta.toFixed(1)}% basket lift`,
        positive: aovDelta >= 0,
        points: '0,18 16,17 32,15 48,12 64,11 80,7',
      },
      {
        id: 'refund',
        label: 'Refund & Dispute Rate',
        value: `${refundRate.toFixed(2)}%`,
        delta: '-0.31 pts vs 30d avg',
        positive: true,
        points: '0,7 16,10 32,13 48,15 64,19 80,22',
      },
    ];
  }, [series, region]);

  // Chart geometry calculation (SVG viewBox 680 x 230)
  const chartGeom = useMemo(() => {
    const W = 680;
    const H = 230;
    const padL = 52;
    const padR = 18;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const values = series.map((p) =>
      chartMetric === 'revenue' ? p.revenue : chartMetric === 'orders' ? p.orders : p.marginPct
    );
    const priorValues = series.map((p) =>
      chartMetric === 'revenue'
        ? p.priorRevenue
        : chartMetric === 'orders'
          ? p.priorOrders
          : Math.max(32, p.marginPct - 1.8)
    );

    const rawMax = Math.max(...values, ...(comparePrior ? priorValues : [0]));
    const rawMin = chartMetric === 'margin' ? 32 : 0;
    const maxVal = chartMetric === 'margin' ? Math.ceil((rawMax + 2) / 2) * 2 : rawMax * 1.14;
    const span = Math.max(1, maxVal - rawMin);

    const coords = series.map((pt, idx) => {
      const x = padL + (series.length === 1 ? plotW / 2 : (idx / (series.length - 1)) * plotW);
      const val = values[idx];
      const priorVal = priorValues[idx];
      const y = padT + plotH - ((val - rawMin) / span) * plotH;
      const priorY = padT + plotH - ((priorVal - rawMin) / span) * plotH;
      return {
        x,
        y,
        priorY,
        val,
        priorVal,
        point: pt,
      };
    });

    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
    const priorPath = coords
      .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.priorY.toFixed(1)}`)
      .join(' ');
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
        : '';

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const v = rawMin + span * t;
      const y = padT + plotH - t * plotH;
      const formatted =
        chartMetric === 'revenue'
          ? formatCurrency(v, true)
          : chartMetric === 'orders'
            ? Math.round(v).toLocaleString()
            : `${v.toFixed(0)}%`;
      return { y, label: formatted };
    });

    return { W, H, padL, padR, padT, padB, plotH, coords, linePath, priorPath, areaPath, ticks };
  }, [series, chartMetric, comparePrior]);

  // Channel mix donut calculations
  const donutSegments = useMemo(() => {
    const r = 56;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    return CHANNEL_MIX.map((item) => {
      const len = (item.sharePct / 100) * circ;
      const seg = {
        ...item,
        revenueScaled: Math.round(item.revenue * mult),
        ordersScaled: Math.round(item.orders * mult),
        dashArray: `${len.toFixed(2)} ${(circ - len).toFixed(2)}`,
        dashOffset: -offset,
      };
      offset += len;
      return seg;
    });
  }, [mult]);

  const activeChannel = useMemo(
    () => donutSegments.find((s) => s.id === hoveredChannelId) ?? null,
    [donutSegments, hoveredChannelId]
  );

  // Filtered & sorted orders
  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders
      .filter((ord) => {
        const matchesRegion = region === 'all' || ord.region === region;
        const matchesStatus = statusFilter === 'All' || ord.status === statusFilter;
        const matchesChannel = channelFilter === 'All' || ord.channel === channelFilter;
        const matchesSearch =
          !q ||
          ord.id.toLowerCase().includes(q) ||
          ord.customer.toLowerCase().includes(q) ||
          ord.company.toLowerCase().includes(q) ||
          ord.email.toLowerCase().includes(q) ||
          ord.shippingCity.toLowerCase().includes(q);
        return matchesRegion && matchesStatus && matchesChannel && matchesSearch;
      })
      .sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1;
        if (sortKey === 'id') return a.id.localeCompare(b.id) * dir;
        return (a[sortKey] - b[sortKey]) * dir;
      });
  }, [orders, region, statusFilter, channelFilter, orderSearch, sortKey, sortDir]);

  const totalOrderPages = Math.max(1, Math.ceil(filteredOrders.length / ordersPerPage));
  const safeOrderPage = Math.min(orderPage, totalOrderPages);
  const pagedOrders = filteredOrders.slice(
    (safeOrderPage - 1) * ordersPerPage,
    safeOrderPage * ordersPerPage
  );

  const toggleOrderSort = (key: OrderSortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const allPageOrdersSelected =
    pagedOrders.length > 0 && pagedOrders.every((o) => selectedOrderIds.includes(o.id));

  const toggleSelectAllPage = () => {
    if (allPageOrdersSelected) {
      const pageSet = new Set(pagedOrders.map((o) => o.id));
      setSelectedOrderIds((prev) => prev.filter((id) => !pageSet.has(id)));
    } else {
      setSelectedOrderIds((prev) => Array.from(new Set([...prev, ...pagedOrders.map((o) => o.id)])));
    }
  };

  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkFulfill = () => {
    if (selectedOrderIds.length === 0) return;
    setOrders((prev) =>
      prev.map((o) => (selectedOrderIds.includes(o.id) && o.status !== 'Refunded' ? { ...o, status: 'Fulfilled' } : o))
    );
    onNotify(
      'Orders marked fulfilled',
      `Updated ${selectedOrderIds.length} selected order${selectedOrderIds.length > 1 ? 's' : ''} to Fulfilled.`,
      'success'
    );
    setSelectedOrderIds([]);
  };

  const handleReorderSku = (sku: string, name: string) => {
    setInventoryAlerts((prev) =>
      prev.map((item) =>
        item.sku === sku ? { ...item, onHand: Math.min(item.capacity, item.onHand + 60) } : item
      )
    );
    setReorderedSkus((prev) => (prev.includes(sku) ? prev : [...prev, sku]));
    onNotify('Purchase order dispatched', `Queued +60 units of ${name} (${sku}) to warehouse intake.`, 'success');
  };

  const handleUpdateSingleOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    setInspectedOrder((prev) => (prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev));
    onNotify(
      `Order ${orderId} updated`,
      `Status changed to ${nextStatus}.`,
      nextStatus === 'Refunded' ? 'warning' : 'success'
    );
  };

  const renderOrderStatus = (status: OrderStatus) => {
    if (status === 'Fulfilled') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Fulfilled</span>
        </span>
      );
    }
    if (status === 'Shipped') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 whitespace-nowrap">
          <Truck className="w-3.5 h-3.5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
          <span>Shipped</span>
        </span>
      );
    }
    if (status === 'Processing') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Processing</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400 whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Refunded</span>
      </span>
    );
  };

  const renderProductIcon = (kind: TopProductItem['iconKind']) => {
    if (kind === 'printer') return <Printer className="w-4 h-4" aria-hidden="true" />;
    if (kind === 'sensor') return <Cpu className="w-4 h-4" aria-hidden="true" />;
    if (kind === 'rfid') return <Radio className="w-4 h-4" aria-hidden="true" />;
    return <Layers className="w-4 h-4" aria-hidden="true" />;
  };

  return (
    <section
      id="section-ecommerce"
      aria-label="Sample E-Commerce Admin Dashboard"
      className="scroll-mt-20 space-y-6"
    >
      {/* Workspace Header & Interactive Scope Toolbar */}
      <div className="studio-card rounded-2xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
            <span className="font-semibold text-slate-900 dark:text-neutral-100">Commerce Control Plane</span>
            <span aria-hidden="true">·</span>
            <span>{REGION_LABELS[region]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums uppercase">Theme: {colorTheme}</span>
          </div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            E-Commerce Operations &amp; Revenue Admin
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Region Selector */}
          <div className="relative inline-flex items-center">
            <Globe
              className="w-3.5 h-3.5 text-slate-500 dark:text-neutral-400 absolute left-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <select
              aria-label="Storefront region filter"
              value={region}
              onChange={(e) => {
                setRegion(e.target.value as StoreRegion);
                setOrderPage(1);
              }}
              className="h-9 pl-8 pr-7 text-xs font-medium bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600 cursor-pointer"
            >
              <option value="all">All Regions</option>
              <option value="na">North America</option>
              <option value="eu">Europe (EU)</option>
              <option value="apac">Asia-Pacific</option>
            </select>
          </div>

          {/* Date Window Segmented Control */}
          <div
            role="group"
            aria-label="Reporting timeframe"
            className="studio-track inline-flex items-center gap-0.5 p-1 rounded-xl"
          >
            {(
              [
                { id: 'today', label: 'Today' },
                { id: '7d', label: '7D' },
                { id: '30d', label: '30D' },
                { id: 'qtd', label: 'QTD' },
              ] as const
            ).map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() => setDateWindow(win.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                  dateWindow === win.id
                    ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                }`}
              >
                {win.label}
              </button>
            ))}
          </div>

          {/* Prior Period Overlay Toggle */}
          <button
            type="button"
            aria-pressed={comparePrior}
            onClick={() => setComparePrior((v) => !v)}
            className={`studio-btn-secondary inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              comparePrior
                ? 'text-brand-700 dark:text-brand-300 border-brand-300 dark:border-brand-500/40'
                : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Compare Prior</span>
          </button>

          {/* Export Action */}
          <button
            type="button"
            onClick={() =>
              onNotify(
                'Commerce report exported',
                `Downloaded ${REGION_LABELS[region]} (${dateWindow.toUpperCase()}) ledger CSV.`,
                'success'
              )
            }
            className="studio-btn-primary inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* 1. 4-Column KPI Metric Plinths */}
      <div id="ecom-kpis" className="scroll-mt-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiSummary.map((kpi) => (
          <div key={kpi.id} className="studio-card rounded-2xl p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-neutral-400">{kpi.label}</span>
              <svg width="80" height="26" viewBox="0 0 80 26" className="shrink-0" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke={kpi.id === 'refund' ? '#047857' : 'var(--brand-600)'}
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={kpi.points}
                />
              </svg>
            </div>
            <div className="space-y-1">
              <div className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 tabular-nums">
                {kpi.value}
              </div>
              <div
                className={`inline-flex items-center gap-1 text-xs font-medium tabular-nums ${
                  kpi.positive ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                }`}
              >
                {kpi.positive ? (
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{kpi.delta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Primary Analytics Row: Area/Line Revenue Chart (8 cols) + Channel Donut & Categories (4 cols) */}
      <div id="ecom-charts" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Multi-Series Interactive SVG Area Chart */}
        <div className="lg:col-span-8 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                Revenue &amp; Order Trajectory
              </h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Hover points to inspect interval revenue, order count, and margin
              </p>
            </div>

            <div className="studio-track inline-flex items-center gap-0.5 p-0.5 rounded-lg">
              {(
                [
                  { id: 'revenue', label: 'Revenue' },
                  { id: 'orders', label: 'Orders' },
                  { id: 'margin', label: 'Net Margin' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setChartMetric(m.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    chartMetric === m.id
                      ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            {/* Interactive Legend Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-neutral-200">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-brand-600" aria-hidden="true" />
                  <span>
                    Current ({chartMetric === 'revenue' ? 'USD' : chartMetric === 'orders' ? 'Orders' : 'Gross %'})
                  </span>
                </span>
                {comparePrior && (
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-neutral-400">
                    <span
                      className="w-3.5 border-t-2 border-dashed border-slate-400 dark:border-neutral-500"
                      aria-hidden="true"
                    />
                    <span>Prior Period</span>
                  </span>
                )}
              </div>

              {hoveredChartIdx !== null && chartGeom.coords[hoveredChartIdx] ? (
                <div className="font-mono text-xs text-slate-900 dark:text-neutral-100 tabular-nums flex items-center gap-2">
                  <span className="text-slate-500 dark:text-neutral-400">
                    {chartGeom.coords[hoveredChartIdx].point.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-brand-700 dark:text-brand-300">
                    {formatCurrency(chartGeom.coords[hoveredChartIdx].point.revenue)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{chartGeom.coords[hoveredChartIdx].point.orders.toLocaleString()} orders</span>
                  <span aria-hidden="true">·</span>
                  <span>{chartGeom.coords[hoveredChartIdx].point.marginPct.toFixed(1)}% margin</span>
                </div>
              ) : (
                <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">
                  Peak: {formatCurrency(Math.max(...series.map((s) => s.revenue)))}
                </span>
              )}
            </div>

            {/* Responsive SVG Line & Area Chart */}
            <div className="relative w-full">
              <svg
                viewBox={`0 0 ${chartGeom.W} ${chartGeom.H}`}
                className="w-full h-56 overflow-visible select-none"
                role="img"
                aria-label="Revenue and order volume trajectory chart"
              >
                <defs>
                  <linearGradient id="ecom-area-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand-500)" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="var(--brand-500)" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Y Ticks */}
                {chartGeom.ticks.map((tick, idx) => (
                  <g key={idx}>
                    <line
                      x1={chartGeom.padL}
                      x2={chartGeom.W - chartGeom.padR}
                      y1={tick.y}
                      y2={tick.y}
                      stroke="currentColor"
                      className="text-slate-200/80 dark:text-white/10"
                      strokeWidth="1"
                    />
                    <text
                      x={chartGeom.padL - 8}
                      y={tick.y + 3.5}
                      textAnchor="end"
                      className="fill-slate-500 dark:fill-neutral-400 font-mono text-[10px]"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {/* Area Fill */}
                <path d={chartGeom.areaPath} fill="url(#ecom-area-grad)" />

                {/* Prior Period Dashed Baseline */}
                {comparePrior && (
                  <path
                    d={chartGeom.priorPath}
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-400 dark:text-neutral-500"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                )}

                {/* Active Series Line */}
                <path
                  d={chartGeom.linePath}
                  fill="none"
                  stroke="var(--brand-600)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Hover Crosshair */}
                {hoveredChartIdx !== null && chartGeom.coords[hoveredChartIdx] && (
                  <line
                    x1={chartGeom.coords[hoveredChartIdx].x}
                    x2={chartGeom.coords[hoveredChartIdx].x}
                    y1={chartGeom.padT}
                    y2={chartGeom.padT + chartGeom.plotH}
                    stroke="var(--brand-500)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Data Points & X Labels + Hit Columns */}
                {chartGeom.coords.map((c, idx) => {
                  const isHovered = hoveredChartIdx === idx;
                  const hitW = chartGeom.coords.length > 1 ? 64 : 120;
                  return (
                    <g
                      key={c.point.label}
                      onMouseEnter={() => setHoveredChartIdx(idx)}
                      onMouseLeave={() => setHoveredChartIdx(null)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={c.x - hitW / 2}
                        y={chartGeom.padT}
                        width={hitW}
                        height={chartGeom.plotH + 22}
                        fill="transparent"
                      />
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={isHovered ? 5.5 : 3.5}
                        fill="var(--background)"
                        stroke="var(--brand-600)"
                        strokeWidth={isHovered ? 2.75 : 2}
                      />
                      <text
                        x={c.x}
                        y={chartGeom.H - 6}
                        textAnchor="middle"
                        className={`font-mono text-[10px] ${
                          isHovered
                            ? 'fill-slate-900 dark:fill-neutral-100 font-semibold'
                            : 'fill-slate-500 dark:fill-neutral-400'
                        }`}
                      >
                        {c.point.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Channel Mix Donut + Category Revenue Meters */}
        <div className="lg:col-span-4 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Channel &amp; Category Mix
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">
              {CHANNEL_MIX.length} channels
            </span>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-5">
            {/* Donut Chart + Legend */}
            <div className="flex items-center gap-4">
              <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 140 140" className="w-32 h-32 -rotate-90" aria-hidden="true">
                  <circle
                    cx="70"
                    cy="70"
                    r="56"
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-100 dark:text-white/10"
                    strokeWidth="14"
                  />
                  {donutSegments.map((seg) => {
                    const dimmed = hoveredChannelId !== null && hoveredChannelId !== seg.id;
                    return (
                      <circle
                        key={seg.id}
                        cx="70"
                        cy="70"
                        r="56"
                        fill="none"
                        stroke={seg.strokeVar}
                        strokeWidth={hoveredChannelId === seg.id ? 17 : 14}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        opacity={dimmed ? 0.32 : 1}
                        className="transition-all duration-150 cursor-pointer"
                        onMouseEnter={() => setHoveredChannelId(seg.id)}
                        onMouseLeave={() => setHoveredChannelId(null)}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
                  <span className="font-display text-base font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
                    {activeChannel ? `${activeChannel.sharePct}%` : '100%'}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-neutral-400 truncate max-w-[78px]">
                    {activeChannel ? activeChannel.channel : 'Gross Mix'}
                  </span>
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                {donutSegments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onMouseEnter={() => setHoveredChannelId(seg.id)}
                    onMouseLeave={() => setHoveredChannelId(null)}
                    onClick={() => setChannelFilter(seg.channel)}
                    className="w-full flex items-center justify-between gap-2 text-left text-xs rounded-md px-1.5 py-1 hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-[2px] shrink-0 ${seg.toneClass}`} aria-hidden="true" />
                      <span className="truncate font-medium text-slate-800 dark:text-neutral-200">{seg.channel}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-600 dark:text-neutral-400 tabular-nums shrink-0">
                      {seg.sharePct}%
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hairline Divider + Top Category Progress Meters */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Category Share</span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400">Revenue</span>
              </div>
              {CATEGORY_SALES.map((cat) => {
                const scaledRev = Math.round(cat.revenue * mult);
                return (
                  <div key={cat.category} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate text-slate-700 dark:text-neutral-300">{cat.category}</span>
                      <span className="font-mono text-[11px] font-medium text-slate-900 dark:text-neutral-100 tabular-nums shrink-0">
                        {formatCurrency(scaledRev, true)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-600 dark:bg-brand-500 transition-all duration-200"
                        style={{ width: `${cat.sharePct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operations & Behavioral Bento (Funnel, Heatmap + SLA, Low-Stock Inventory) */}
      <div id="ecom-operations" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Widget A: Checkout Conversion Funnel */}
        <div className="studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Checkout Conversion Funnel
            </h3>
            <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-300 tabular-nums">
              4.16% CVR
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3.5">
            {CONVERSION_FUNNEL.map((step, idx) => {
              const scaledCount = Math.round(step.count * mult);
              return (
                <div key={step.stage} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-800 dark:text-neutral-200 truncate">
                      {idx + 1}. {step.stage}
                    </span>
                    <span className="font-mono text-slate-900 dark:text-neutral-100 tabular-nums shrink-0">
                      {scaledCount.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-md bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-md transition-all duration-200"
                      style={{
                        width: `${Math.max(4, step.conversionPct)}%`,
                        backgroundColor: `rgba(var(--brand-600-rgb), ${Math.max(0.28, 1 - idx * 0.16)})`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-neutral-400">
                    <span>{step.dropOffNote}</span>
                    <span className="font-mono tabular-nums">{step.conversionPct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Widget B: 7x12 Hourly Order Density Heatmap + Warehouse Fulfillment SLA */}
        <div className="studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Order Cadence Heatmap
            </h3>
            <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 tabular-nums">
              {hoveredHeat ? `${hoveredHeat.day} ${hoveredHeat.hour}:00 · ${hoveredHeat.count} ord` : 'Peak: Fri 10:00'}
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="grid grid-cols-[32px_repeat(12,minmax(0,1fr))] gap-1 items-center text-[10px] font-mono text-slate-400 dark:text-neutral-500">
                <span />
                {HEATMAP_HOURS.map((h) => (
                  <span key={h} className="text-center">
                    {h}
                  </span>
                ))}
              </div>
              {ORDER_HEATMAP.map((row) => (
                <div key={row.day} className="grid grid-cols-[32px_repeat(12,minmax(0,1fr))] gap-1 items-center">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">{row.day}</span>
                  {row.slots.map((count, i) => {
                    const scaled = Math.max(1, Math.round(count * mult));
                    const alpha = Math.min(0.95, 0.1 + (count / 100) * 0.85);
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`${row.day} ${HEATMAP_HOURS[i]}:00 — ${scaled} orders`}
                        onMouseEnter={() => setHoveredHeat({ day: row.day, hour: HEATMAP_HOURS[i], count: scaled })}
                        onMouseLeave={() => setHoveredHeat(null)}
                        className="h-5 rounded-[4px] border border-black/[0.04] dark:border-white/[0.06] transition-transform duration-150 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                        style={{ backgroundColor: `rgba(var(--brand-500-rgb), ${alpha.toFixed(2)})` }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Fulfillment SLA Meters */}
            <div className="pt-3.5 border-t border-slate-200/80 dark:border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Fulfillment SLA Readiness</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
                  98.7% on-time
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-neutral-400">Pick &lt; 2h</div>
                  <div className="font-mono font-bold text-slate-900 dark:text-neutral-100 tabular-nums mt-0.5">99.1%</div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-neutral-400">Pack Accuracy</div>
                  <div className="font-mono font-bold text-slate-900 dark:text-neutral-100 tabular-nums mt-0.5">99.8%</div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-neutral-400">Same-Day Ship</div>
                  <div className="font-mono font-bold text-slate-900 dark:text-neutral-100 tabular-nums mt-0.5">96.4%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Widget C: Inventory Health & Inline Restock Queue */}
        <div className="studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Low-Stock Replenishment
            </h3>
            <span className="font-mono text-xs text-amber-700 dark:text-amber-400 tabular-nums">
              {inventoryAlerts.filter((i) => i.onHand < i.reorderPoint).length} below threshold
            </span>
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-white/10 flex-1">
            {inventoryAlerts.map((item) => {
              const pct = Math.min(100, Math.round((item.onHand / item.capacity) * 100));
              const isLow = item.onHand < item.reorderPoint;
              const wasReordered = reorderedSkus.includes(item.sku);
              return (
                <div key={item.sku} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100 truncate">
                        {item.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                          isLow ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {item.onHand} / {item.capacity}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          isLow ? 'bg-amber-600 dark:bg-amber-400' : 'bg-emerald-600 dark:bg-emerald-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-neutral-400 font-mono flex items-center gap-1.5 truncate">
                      <span>{item.sku}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.warehouse}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReorderSku(item.sku, item.name)}
                    className="studio-btn-secondary inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-800 dark:text-neutral-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    <span>{wasReordered ? '+60 More' : 'Restock'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Top Selling Catalog Strip */}
      <div id="ecom-catalog" className="scroll-mt-20 studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Top SKU Velocity &amp; Margin
            </h3>
            <p className="text-xs text-slate-500 dark:text-neutral-400">
              Highest-contributing storefront catalog items across active fulfillment bays
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">
            4 featured SKUs
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 dark:divide-white/10">
          {TOP_PRODUCTS.map((prod) => {
            const unitsScaled = Math.round(prod.unitsSold * mult);
            const revScaled = Math.round(prod.revenue * mult);
            return (
              <div key={prod.sku} className="p-5 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-500/15 border border-brand-200/70 dark:border-brand-500/30 text-brand-700 dark:text-brand-300 flex items-center justify-center shrink-0">
                    {renderProductIcon(prod.iconKind)}
                  </div>
                  <span
                    className={`text-[11px] font-medium tabular-nums ${
                      prod.stockState === 'In Stock'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {prod.stockState}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-slate-500 dark:text-neutral-400">{prod.category}</div>
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100 leading-snug">
                    {prod.name}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-neutral-400">{prod.sku}</div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-end justify-between gap-2">
                  <div>
                    <div className="font-display text-base font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
                      {formatCurrency(revScaled)}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 tabular-nums">
                      {unitsScaled.toLocaleString()} sold · ${prod.unitPrice}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    +{prod.trendPct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Enterprise Orders Management Data Grid */}
      <div id="ecom-orders" className="scroll-mt-20 studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Recent Storefront Orders
            </h3>
            <p className="text-xs text-slate-500 dark:text-neutral-400">
              Filter by fulfillment status, channel, or click inspect to review packing &amp; refund actions
            </p>
          </div>

          {/* Table State Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 dark:text-neutral-400 hidden sm:inline">Table state:</span>
            <div className="studio-track flex items-center gap-0.5 p-0.5 rounded-lg">
              {(['populated', 'loading', 'empty'] as TableStateMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTableState(mode)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    tableState === mode
                      ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Filter Bar */}
        <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
            <div className="relative w-full sm:w-64">
              <Search
                className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => {
                  setOrderSearch(e.target.value);
                  setOrderPage(1);
                }}
                placeholder="Search order ID, customer, city..."
                aria-label="Search orders"
                className="w-full h-8 pl-8 pr-2.5 text-xs bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-md text-slate-900 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div className="studio-track flex items-center gap-0.5 p-0.5 rounded-lg overflow-x-auto max-w-full">
              {(['All', 'Fulfilled', 'Processing', 'Shipped', 'Refunded'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setOrderPage(1);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    statusFilter === st
                      ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <select
            aria-label="Filter orders by channel"
            value={channelFilter}
            onChange={(e) => {
              setChannelFilter(e.target.value as 'All' | SalesChannel);
              setOrderPage(1);
            }}
            className="h-8 px-2.5 text-xs font-medium bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-md text-slate-800 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600 cursor-pointer"
          >
            <option value="All">All Channels</option>
            <option value="Direct Web">Direct Web</option>
            <option value="B2B Wholesale">B2B Wholesale</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Marketplace">Marketplace</option>
          </select>
        </div>

        {/* Bulk Action Bar */}
        {tableState === 'populated' && selectedOrderIds.length > 0 && (
          <div className="px-5 py-2.5 bg-brand-50/70 dark:bg-brand-500/15 border-b border-brand-200/70 dark:border-brand-500/25 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-brand-800 dark:text-brand-200 tabular-nums">
              {selectedOrderIds.length} order{selectedOrderIds.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBulkFulfill}
                className="studio-btn-primary inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-white rounded-md cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mark Fulfilled</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotify('Orders exported', `Exported ${selectedOrderIds.length} order invoices to CSV.`, 'success');
                }}
                className="studio-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedOrderIds([])}
                className="px-2 py-1 text-xs font-medium text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Table Body */}
        {tableState === 'loading' ? (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-4 h-4 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
                  <div className="w-24 h-3.5 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
                  <div className="w-48 h-3.5 rounded bg-slate-100 dark:bg-white/10 animate-pulse hidden sm:block" />
                </div>
                <div className="w-20 h-3.5 rounded bg-slate-100 dark:bg-white/10 animate-pulse" />
                <div className="w-16 h-3.5 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
              </div>
            ))}
          </div>
        ) : tableState === 'empty' || pagedOrders.length === 0 ? (
          <div className="py-14 px-6 text-center flex flex-col items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-neutral-300">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                No matching orders found
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Reset active channel, region, or status filters to view live storefront transactions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTableState('populated');
                setOrderSearch('');
                setStatusFilter('All');
                setChannelFilter('All');
                setRegion('all');
              }}
              className="studio-btn-primary px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg cursor-pointer"
            >
              Reset Order Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] text-xs font-semibold text-slate-600 dark:text-neutral-300">
                  <th className="py-2.5 pl-5 pr-3 w-10">
                    <input
                      type="checkbox"
                      aria-label="Select all orders on page"
                      checked={allPageOrdersSelected}
                      onChange={toggleSelectAllPage}
                      className="w-4 h-4 rounded border-slate-300 dark:border-white/20 accent-brand-600 cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => toggleOrderSort('id')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Order / Customer</span>
                      {sortKey === 'id' ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        ) : (
                          <ArrowDown className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-neutral-500" />
                      )}
                    </button>
                  </th>
                  <th className="py-2.5 px-3 hidden md:table-cell">Channel &amp; Payment</th>
                  <th className="py-2.5 px-3 text-right hidden sm:table-cell">
                    <button
                      type="button"
                      onClick={() => toggleOrderSort('itemsCount')}
                      className="inline-flex items-center justify-end gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Items</span>
                      {sortKey === 'itemsCount' ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        ) : (
                          <ArrowDown className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-neutral-500" />
                      )}
                    </button>
                  </th>
                  <th className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleOrderSort('total')}
                      className="inline-flex items-center justify-end gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Total</span>
                      {sortKey === 'total' ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        ) : (
                          <ArrowDown className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 text-slate-400 dark:text-neutral-500" />
                      )}
                    </button>
                  </th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 pr-5 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-xs">
                {pagedOrders.map((order) => {
                  const selected = selectedOrderIds.includes(order.id);
                  return (
                    <tr
                      key={order.id}
                      className={`h-11 transition-colors ${
                        selected
                          ? 'bg-brand-50/40 dark:bg-brand-500/10'
                          : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-2 pl-5 pr-3">
                        <input
                          type="checkbox"
                          aria-label={`Select order ${order.id}`}
                          checked={selected}
                          onChange={() => toggleSelectOrder(order.id)}
                          className="w-4 h-4 rounded border-slate-300 dark:border-white/20 accent-brand-600 cursor-pointer"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <div className="font-medium text-slate-900 dark:text-neutral-100">
                          {order.customer}{' '}
                          <span className="text-slate-400 dark:text-neutral-500 font-normal">· {order.company}</span>
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                          <span>{order.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{order.shippingCity}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-slate-600 dark:text-neutral-300 hidden md:table-cell">
                        <div className="font-medium text-slate-800 dark:text-neutral-200">{order.channel}</div>
                        <div className="text-[11px] text-slate-500 dark:text-neutral-400">
                          {order.paymentMethod} · <span className="font-mono tabular-nums">{order.placedAt}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-700 dark:text-neutral-300 tabular-nums hidden sm:table-cell">
                        {order.itemsCount}
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-semibold text-slate-900 dark:text-neutral-100 tabular-nums">
                        {formatCurrency(order.total)}
                      </td>
                      <td className="py-2 px-3">{renderOrderStatus(order.status)}</td>
                      <td className="py-2 pl-3 pr-5 text-right">
                        <button
                          type="button"
                          onClick={() => setInspectedOrder(order)}
                          className="p-1.5 rounded-md text-slate-500 dark:text-neutral-400 hover:text-brand-700 dark:hover:text-brand-300 hover:bg-brand-100/70 dark:hover:bg-brand-500/15 transition-colors cursor-pointer"
                          aria-label={`Inspect order ${order.id}`}
                          title={`Inspect order ${order.id}`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="px-5 py-3 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono tabular-nums">
            Showing {tableState === 'populated' ? pagedOrders.length : 0} of{' '}
            {tableState === 'populated' ? filteredOrders.length : 0} orders
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safeOrderPage <= 1 || tableState !== 'populated'}
              onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
              className="studio-btn-secondary w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
              aria-label="Previous orders page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-xs text-slate-700 dark:text-neutral-300 tabular-nums">
              {safeOrderPage} / {totalOrderPages}
            </span>
            <button
              type="button"
              disabled={safeOrderPage >= totalOrderPages || tableState !== 'populated'}
              onClick={() => setOrderPage((p) => Math.min(totalOrderPages, p + 1))}
              className="studio-btn-secondary w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
              aria-label="Next orders page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 6. Retention Cohort Matrix (7 cols) + Live Storefront Ledger Timeline (5 cols) */}
      <div id="ecom-cohorts" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Monthly Customer Retention Cohort Matrix */}
        <div className="lg:col-span-7 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                Repeat Buyer Cohort Retention
              </h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Percentage of first-time accounts placing a repeat order by month
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">M0 – M5</span>
          </div>

          <div className="p-5 overflow-x-auto flex-1">
            <table className="w-full text-left border-separate border-spacing-1.5 text-xs">
              <thead>
                <tr className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                  <th className="py-1 pr-2 font-medium">Cohort</th>
                  <th className="py-1 px-2 text-right font-medium">Accounts</th>
                  {['M0', 'M1', 'M2', 'M3', 'M4', 'M5'].map((m) => (
                    <th key={m} className="py-1 px-2 text-center font-medium">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COHORT_MATRIX.map((row) => (
                  <tr key={row.cohort}>
                    <td className="py-1 pr-2 font-medium text-slate-800 dark:text-neutral-200 whitespace-nowrap">
                      {row.cohort}
                    </td>
                    <td className="py-1 px-2 text-right font-mono text-slate-500 dark:text-neutral-400 tabular-nums">
                      {Math.round(row.customers * mult).toLocaleString()}
                    </td>
                    {row.months.map((val, idx) => {
                      if (val === null) {
                        return (
                          <td
                            key={idx}
                            className="py-1.5 px-2 text-center rounded-md bg-slate-50 dark:bg-white/[0.03] text-slate-300 dark:text-neutral-600 font-mono tabular-nums"
                          >
                            —
                          </td>
                        );
                      }
                      const alpha = idx === 0 ? 0.85 : Math.max(0.14, (val / 100) * 0.72);
                      const highContrast = alpha >= 0.48;
                      return (
                        <td
                          key={idx}
                          className={`py-1.5 px-2 text-center rounded-md font-mono font-semibold tabular-nums ${
                            highContrast ? 'text-white' : 'text-slate-900 dark:text-neutral-100'
                          }`}
                          style={{ backgroundColor: `rgba(var(--brand-600-rgb), ${alpha.toFixed(2)})` }}
                        >
                          {val}%
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Storefront Activity & Payout Ledger */}
        <div className="lg:col-span-5 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Treasury &amp; Storefront Activity
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">Today</span>
          </div>

          <div className="p-5 flex-1 divide-y divide-slate-200/80 dark:divide-white/10">
            {STORE_EVENTS.map((evt) => (
              <div key={evt.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border ${
                      evt.tone === 'nominal'
                        ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                        : evt.tone === 'brand'
                          ? 'bg-brand-50 dark:bg-brand-500/15 border-brand-200 dark:border-brand-500/30 text-brand-700 dark:text-brand-300'
                          : evt.tone === 'warning'
                            ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-400'
                            : 'bg-slate-100 dark:bg-white/10 border-slate-200 dark:border-white/15 text-slate-600 dark:text-neutral-300'
                    }`}
                    aria-hidden="true"
                  >
                    {evt.tone === 'nominal' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : evt.tone === 'brand' ? (
                      <CreditCard className="w-3.5 h-3.5" />
                    ) : evt.tone === 'warning' ? (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    ) : (
                      <RotateCcw className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100 truncate">
                      {evt.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate mt-0.5">
                      {evt.detail}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {evt.amount && (
                    <div
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        evt.amount.startsWith('+')
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-700 dark:text-neutral-300'
                      }`}
                    >
                      {evt.amount}
                    </div>
                  )}
                  <div className="font-mono text-[11px] text-slate-400 dark:text-neutral-500 tabular-nums">
                    {evt.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Detail Slide-Over Drawer */}
      {inspectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ecom-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 dark:bg-black/70 backdrop-blur-[1px]"
          onClick={() => setInspectedOrder(null)}
        >
          <div
            className="w-full max-w-md h-full bg-white dark:bg-card border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-4">
              <div>
                <h2 id="ecom-drawer-title" className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                  Order {inspectedOrder.id}
                </h2>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  {inspectedOrder.customer} · {inspectedOrder.company}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close order drawer"
                onClick={() => setInspectedOrder(null)}
                className="p-1.5 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-5 text-xs">
              <div className="flex items-center justify-between gap-3">
                {renderOrderStatus(inspectedOrder.status)}
                <span className="font-mono text-slate-500 dark:text-neutral-400 tabular-nums">
                  {inspectedOrder.placedAt}
                </span>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-neutral-400">Sales Channel</span>
                  <span className="font-medium text-slate-900 dark:text-neutral-100">{inspectedOrder.channel}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-neutral-400">Payment Method</span>
                  <span className="font-medium text-slate-900 dark:text-neutral-100">{inspectedOrder.paymentMethod}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-neutral-400">Destination</span>
                  <span className="font-medium text-slate-900 dark:text-neutral-100">{inspectedOrder.shippingCity}</span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-neutral-400">Carrier &amp; Tracking</span>
                  <span className="font-mono text-slate-900 dark:text-neutral-100">
                    {inspectedOrder.carrier} · {inspectedOrder.trackingCode}
                  </span>
                </div>
              </div>

              {/* Line Items Breakdown */}
              <div className="space-y-2.5">
                <div className="font-display font-bold text-slate-900 dark:text-neutral-100 flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                  <span>Line Items ({inspectedOrder.itemsCount})</span>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-white/10 divide-y divide-slate-200 dark:divide-white/10">
                  {inspectedOrder.lineItems.map((li) => (
                    <div key={li.sku} className="p-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 dark:text-neutral-100 truncate">{li.name}</div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-neutral-400">
                          {li.sku} · Qty {li.qty}
                        </div>
                      </div>
                      <span className="font-mono font-semibold text-slate-900 dark:text-neutral-100 tabular-nums shrink-0">
                        {formatCurrency(li.qty * li.unitPrice)}
                      </span>
                    </div>
                  ))}
                  <div className="px-3 py-2.5 bg-slate-50/70 dark:bg-white/[0.03] flex items-center justify-between font-semibold text-slate-900 dark:text-neutral-100">
                    <span>Order Total</span>
                    <span className="font-mono tabular-nums">{formatCurrency(inspectedOrder.total)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={inspectedOrder.status === 'Refunded'}
                onClick={() => handleUpdateSingleOrderStatus(inspectedOrder.id, 'Refunded')}
                className="studio-btn-secondary px-3 py-2 text-xs font-medium text-red-700 dark:text-red-400 rounded-lg disabled:opacity-40 cursor-pointer"
              >
                Issue Refund
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onNotify(
                      'Packing slip queued',
                      `Sent ${inspectedOrder.id} 4x6 thermal packing slip to printer.`,
                      'info'
                    )
                  }
                  className="studio-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Packing Slip</span>
                </button>
                <button
                  type="button"
                  disabled={inspectedOrder.status === 'Fulfilled' || inspectedOrder.status === 'Refunded'}
                  onClick={() => handleUpdateSingleOrderStatus(inspectedOrder.id, 'Fulfilled')}
                  className="studio-btn-primary px-3.5 py-2 text-xs font-semibold text-white rounded-lg disabled:opacity-40 cursor-pointer"
                >
                  Mark Fulfilled
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
