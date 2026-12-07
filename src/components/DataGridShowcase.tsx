import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  Package,
  Search,
  TrendingDown,
  TrendingUp,
  Truck,
  XCircle,
} from 'lucide-react';
import {
  SHIPMENT_RECORDS,
  THROUGHPUT_DATA,
  type ShipmentRecord,
  type ShipmentStatus,
} from '../data/showcaseData';

interface DataGridShowcaseProps {
  onInspectRecord: (record: ShipmentRecord) => void;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

type TableStateMode = 'populated' | 'loading' | 'empty';
type SortKey = 'id' | 'units' | 'weightKg';
type SortDir = 'asc' | 'desc';

export function DataGridShowcase({ onInspectRecord, onNotify }: DataGridShowcaseProps) {
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('7D');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Table states
  const [viewMode, setViewMode] = useState<TableStateMode>('populated');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ShipmentStatus>('All');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [selectedIds, setSelectedIds] = useState<string[]>(['INS-8841']);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const chartData = THROUGHPUT_DATA[timeframe];
  const maxVolume = Math.max(...chartData.map((d) => d.volume));

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHIPMENT_RECORDS.filter((row) => {
      const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
      const matchesSearch =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.sku.toLowerCase().includes(q) ||
        row.product.toLowerCase().includes(q) ||
        row.zone.toLowerCase().includes(q) ||
        row.carrier.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    }).sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'id') return a.id.localeCompare(b.id) * mul;
      return (a[sortKey] - b[sortKey]) * mul;
    });
  }, [search, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedRows = filteredRows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleRowSelection = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allPageSelected =
    pagedRows.length > 0 && pagedRows.every((row) => selectedIds.includes(row.id));

  const togglePageSelection = () => {
    if (allPageSelected) {
      const pageIds = new Set(pagedRows.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...pagedRows.map((r) => r.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const renderStatusIndicator = (status: ShipmentStatus) => {
    if (status === 'Verified') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Verified</span>
        </span>
      );
    }
    if (status === 'In Transit') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 whitespace-nowrap">
          <Truck className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-neutral-400" aria-hidden="true" />
          <span>In Transit</span>
        </span>
      );
    }
    if (status === 'Quarantine') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Quarantine</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400 whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Exception</span>
      </span>
    );
  };

  const kpis = [
    {
      label: 'Fulfillment SLA',
      value: '99.4%',
      delta: '+0.6% vs last 30d',
      positive: true,
      points: '0,22 16,18 32,20 48,14 64,11 80,6',
    },
    {
      label: 'Active Consignments',
      value: '1,428',
      delta: '+142 dispatched today',
      positive: true,
      points: '0,24 16,21 32,16 48,18 64,9 80,5',
    },
    {
      label: 'Avg. Turnaround',
      value: '14.2m',
      delta: '-2.1m faster cycle',
      positive: true,
      points: '0,8 16,12 32,14 48,16 64,19 80,22',
    },
    {
      label: 'Exception Queue',
      value: '12',
      delta: '+3 awaiting scan',
      positive: false,
      points: '0,18 16,20 32,15 48,17 64,12 80,10',
    },
  ];

  return (
    <section id="section-data-grid" aria-label="Enterprise Data Grid and Analytics" className="scroll-mt-20 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            02. KPI Metrics, Charts & Data Grid
          </h2>
          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Tabular-numeral metric plinths, interactive throughput charts, and multi-state enterprise tables.
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono tabular-nums">
          Row Density: 40px · Tabular Figures
        </span>
      </div>

      {/* 4-Column KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="studio-card rounded-2xl p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-neutral-400">{kpi.label}</span>
              <svg width="80" height="26" viewBox="0 0 80 26" className="shrink-0" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke={kpi.positive ? 'var(--brand-600)' : '#d97706'}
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
                  kpi.positive ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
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

      {/* Throughput Bar Chart */}
      <div className="studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400">
            <span className="font-semibold text-slate-900 dark:text-neutral-100">Label & Dispatch Throughput</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-white/20">·</span>
            <span className="font-mono tabular-nums">
              {chartData.reduce((acc, p) => acc + p.volume, 0).toLocaleString()} units
            </span>
          </div>

          <div className="studio-track inline-flex items-center gap-0.5 p-0.5 rounded-lg">
            {(['7D', '30D', '90D'] as const).map((tf) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer ${
                  timeframe === tf
                    ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="h-44 flex items-end gap-3 sm:gap-5 pt-6 border-b border-slate-200 dark:border-white/10 pb-2">
            {chartData.map((point, idx) => {
              const heightPct = Math.round((point.volume / maxVolume) * 100);
              const isHovered = hoveredBar === idx;
              return (
                <div
                  key={point.label}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group relative"
                >
                  {isHovered && (
                    <div className="absolute -top-6 px-2 py-1 rounded-md bg-slate-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-[11px] tabular-nums whitespace-nowrap shadow-sm z-10">
                      {point.volume.toLocaleString()} · {point.slaPct}% SLA
                    </div>
                  )}
                  <div className="w-full max-w-[52px] h-full flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-colors duration-150 ${
                        isHovered
                          ? 'bg-gradient-to-b from-brand-500 to-brand-600'
                          : idx === chartData.length - 1
                            ? 'bg-brand-600'
                            : 'bg-slate-200 dark:bg-white/15 group-hover:bg-brand-400'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-3 sm:gap-5 pt-2">
            {chartData.map((point) => (
              <div key={point.label} className="flex-1 text-center font-mono text-xs text-slate-500 dark:text-neutral-400">
                {point.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enterprise Data Table */}
      <div className="studio-card rounded-2xl overflow-hidden">
        {/* Table Toolbar */}
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[240px]">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter queue..."
                className="w-full h-8 pl-8 pr-2.5 text-xs bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-md text-slate-900 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>

            <div className="studio-track flex items-center gap-0.5 p-0.5 rounded-lg overflow-x-auto max-w-full">
              {(['All', 'Verified', 'In Transit', 'Quarantine', 'Exception'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setPage(1);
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

          {/* State Completeness Switcher (Populated / Loading / Empty) */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 dark:text-neutral-400 hidden md:inline">View state:</span>
            <div className="studio-track flex items-center gap-0.5 p-0.5 rounded-lg">
              {(['populated', 'loading', 'empty'] as TableStateMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    viewMode === mode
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

        {/* Bulk Selection Bar */}
        {viewMode === 'populated' && selectedIds.length > 0 && (
          <div className="px-5 py-2.5 bg-brand-50/70 dark:bg-brand-500/15 border-b border-brand-200/70 dark:border-brand-500/25 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-brand-800 dark:text-brand-200 tabular-nums">
              {selectedIds.length} consignment{selectedIds.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Batch exported',
                    `Exported ${selectedIds.length} selected records to CSV.`,
                    'success'
                  )
                }
                className="studio-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Selected</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Table Content */}
        {viewMode === 'loading' ? (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-4 h-4 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
                  <div className="w-24 h-3.5 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
                  <div className="w-44 h-3.5 rounded bg-slate-100 dark:bg-white/10 animate-pulse hidden sm:block" />
                </div>
                <div className="w-20 h-3.5 rounded bg-slate-100 dark:bg-white/10 animate-pulse" />
                <div className="w-16 h-3.5 rounded bg-slate-200 dark:bg-white/15 animate-pulse" />
              </div>
            ))}
          </div>
        ) : viewMode === 'empty' || pagedRows.length === 0 ? (
          <div className="py-14 px-6 text-center flex flex-col items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-neutral-300">
              <Package className="w-5 h-5" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                No matching consignments
              </h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                {viewMode === 'empty'
                  ? 'Import a CSV manifest or switch back to the populated dataset to inspect active warehouse shipments.'
                  : 'Adjust your search query or status filter to view matching rows.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setViewMode('populated');
                setSearch('');
                setStatusFilter('All');
              }}
              className="studio-btn-primary px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg cursor-pointer"
            >
              Restore Sample Records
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
                      aria-label="Select all rows on page"
                      checked={allPageSelected}
                      onChange={togglePageSelection}
                      className="w-4 h-4 rounded border-slate-300 dark:border-white/20 accent-brand-600 cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('id')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Manifest / SKU</span>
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
                  <th className="py-2.5 px-3 hidden md:table-cell">Facility & Carrier</th>
                  <th className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleSort('units')}
                      className="inline-flex items-center justify-end gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Units</span>
                      {sortKey === 'units' ? (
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
                  <th className="py-2.5 px-3 text-right hidden sm:table-cell">
                    <button
                      type="button"
                      onClick={() => toggleSort('weightKg')}
                      className="inline-flex items-center justify-end gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <span>Weight</span>
                      {sortKey === 'weightKg' ? (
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
                {pagedRows.map((row) => {
                  const isSelected = selectedIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`h-11 transition-colors ${
                        isSelected
                          ? 'bg-brand-50/40 dark:bg-brand-500/10'
                          : 'hover:bg-slate-50/80 dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-2 pl-5 pr-3">
                        <input
                          type="checkbox"
                          aria-label={`Select ${row.id}`}
                          checked={isSelected}
                          onChange={() => toggleRowSelection(row.id)}
                          className="w-4 h-4 rounded border-slate-300 dark:border-white/20 accent-brand-600 cursor-pointer"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <div className="font-medium text-slate-900 dark:text-neutral-100">{row.product}</div>
                        <div className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                          <span>{row.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{row.sku}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-slate-600 dark:text-neutral-300 hidden md:table-cell">
                        <div>{row.zone}</div>
                        <div className="text-[11px] text-slate-500 dark:text-neutral-400">
                          {row.carrier} · <span className="font-mono tabular-nums">{row.updatedAt}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-medium text-slate-900 dark:text-neutral-100 tabular-nums">
                        {row.units.toLocaleString()}
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-600 dark:text-neutral-300 tabular-nums hidden sm:table-cell">
                        {row.weightKg.toFixed(1)} kg
                      </td>
                      <td className="py-2 px-3">{renderStatusIndicator(row.status)}</td>
                      <td className="py-2 pl-3 pr-5 text-right">
                        <button
                          type="button"
                          onClick={() => onInspectRecord(row)}
                          className="p-1.5 rounded-md text-slate-500 dark:text-neutral-400 hover:text-brand-700 dark:hover:text-brand-300 hover:bg-brand-100/70 dark:hover:bg-brand-500/15 transition-colors cursor-pointer"
                          title={`Inspect ${row.id}`}
                          aria-label={`Inspect ${row.id}`}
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

        {/* Table Footer Pagination */}
        <div className="px-5 py-3 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono tabular-nums">
            Showing {viewMode === 'populated' ? pagedRows.length : 0} of{' '}
            {viewMode === 'populated' ? filteredRows.length : 0} records
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1 || viewMode !== 'populated'}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="studio-btn-secondary w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-xs text-slate-700 dark:text-neutral-300 tabular-nums">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages || viewMode !== 'populated'}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="studio-btn-secondary w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compliance Callout Strip (Clean 1px hairline border) */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Dock D-07 Printer Head Notice:</strong> Thermal printhead module calibration recommended before batch #885.
          </span>
        </div>
        <button
          type="button"
          onClick={() => onInspectRecord(SHIPMENT_RECORDS[5])}
          className="text-xs font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 whitespace-nowrap cursor-pointer"
        >
          Inspect Record →
        </button>
      </div>
    </section>
  );
}
