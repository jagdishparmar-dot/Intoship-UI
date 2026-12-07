export type StoreRegion = 'all' | 'na' | 'eu' | 'apac';
export type DateWindow = 'today' | '7d' | '30d' | 'qtd';
export type OrderStatus = 'Fulfilled' | 'Shipped' | 'Processing' | 'Refunded';
export type SalesChannel = 'Direct Web' | 'Mobile App' | 'B2B Wholesale' | 'Marketplace';

export interface EcommerceTimePoint {
  label: string;
  revenue: number;
  priorRevenue: number;
  orders: number;
  priorOrders: number;
  marginPct: number;
}

export interface ChannelMixItem {
  id: string;
  channel: SalesChannel;
  revenue: number;
  orders: number;
  sharePct: number;
  deltaPct: number;
  toneClass: string;
  strokeVar: string;
}

export interface CategorySalesItem {
  category: string;
  skus: number;
  revenue: number;
  sharePct: number;
  deltaPct: number;
}

export interface FunnelStep {
  stage: string;
  count: number;
  conversionPct: number;
  dropOffNote: string;
}

export interface InventoryAlertItem {
  sku: string;
  name: string;
  warehouse: string;
  onHand: number;
  reorderPoint: number;
  capacity: number;
  velocityPerDay: number;
  unitCost: number;
}

export interface TopProductItem {
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  unitsSold: number;
  revenue: number;
  marginPct: number;
  trendPct: number;
  stockState: 'In Stock' | 'Low Stock';
  iconKind: 'printer' | 'sensor' | 'rfid' | 'media';
}

export interface OrderLineItem {
  sku: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export interface EcommerceOrder {
  id: string;
  customer: string;
  company: string;
  email: string;
  channel: SalesChannel;
  region: Exclude<StoreRegion, 'all'>;
  itemsCount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  placedAt: string;
  shippingCity: string;
  carrier: string;
  trackingCode: string;
  lineItems: OrderLineItem[];
}

export interface CohortRow {
  cohort: string;
  customers: number;
  months: (number | null)[];
}

export interface StoreEventItem {
  id: string;
  title: string;
  detail: string;
  amount?: string;
  timestamp: string;
  tone: 'nominal' | 'brand' | 'warning' | 'neutral';
}

export const REGION_LABELS: Record<StoreRegion, string> = {
  all: 'All Regions',
  na: 'North America',
  eu: 'Europe (EU)',
  apac: 'Asia-Pacific',
};

export const REGION_MULTIPLIER: Record<StoreRegion, number> = {
  all: 1,
  na: 0.44,
  eu: 0.36,
  apac: 0.2,
};

export const REVENUE_SERIES: Record<DateWindow, EcommerceTimePoint[]> = {
  today: [
    { label: '00:00', revenue: 3120, priorRevenue: 2740, orders: 48, priorOrders: 43, marginPct: 38.2 },
    { label: '04:00', revenue: 4280, priorRevenue: 3890, orders: 64, priorOrders: 59, marginPct: 39.1 },
    { label: '08:00', revenue: 9640, priorRevenue: 8120, orders: 146, priorOrders: 128, marginPct: 40.8 },
    { label: '12:00', revenue: 13850, priorRevenue: 11940, orders: 212, priorOrders: 184, marginPct: 41.4 },
    { label: '16:00', revenue: 15420, priorRevenue: 13200, orders: 238, priorOrders: 205, marginPct: 42.1 },
    { label: '20:00', revenue: 11290, priorRevenue: 9810, orders: 174, priorOrders: 151, marginPct: 40.3 },
  ],
  '7d': [
    { label: 'Mon', revenue: 21400, priorRevenue: 18900, orders: 332, priorOrders: 298, marginPct: 39.4 },
    { label: 'Tue', revenue: 25680, priorRevenue: 22100, orders: 396, priorOrders: 344, marginPct: 40.2 },
    { label: 'Wed', revenue: 24310, priorRevenue: 23450, orders: 378, priorOrders: 361, marginPct: 39.8 },
    { label: 'Thu', revenue: 29840, priorRevenue: 25120, orders: 454, priorOrders: 389, marginPct: 41.6 },
    { label: 'Fri', revenue: 33920, priorRevenue: 28700, orders: 518, priorOrders: 441, marginPct: 42.4 },
    { label: 'Sat', revenue: 26150, priorRevenue: 23800, orders: 402, priorOrders: 366, marginPct: 41.1 },
    { label: 'Sun', revenue: 23620, priorRevenue: 21100, orders: 366, priorOrders: 325, marginPct: 40.7 },
  ],
  '30d': [
    { label: 'Wk 1', revenue: 152400, priorRevenue: 136800, orders: 2340, priorOrders: 2120, marginPct: 39.6 },
    { label: 'Wk 2', revenue: 168900, priorRevenue: 149200, orders: 2580, priorOrders: 2310, marginPct: 40.5 },
    { label: 'Wk 3', revenue: 181250, priorRevenue: 161400, orders: 2790, priorOrders: 2480, marginPct: 41.3 },
    { label: 'Wk 4', revenue: 196840, priorRevenue: 170500, orders: 3015, priorOrders: 2640, marginPct: 42.2 },
  ],
  qtd: [
    { label: 'Oct', revenue: 612400, priorRevenue: 548000, orders: 9420, priorOrders: 8510, marginPct: 39.9 },
    { label: 'Nov', revenue: 689500, priorRevenue: 602400, orders: 10540, priorOrders: 9260, marginPct: 41.2 },
    { label: 'Dec', revenue: 742800, priorRevenue: 639100, orders: 11380, priorOrders: 9840, marginPct: 42.4 },
  ],
};

export const CHANNEL_MIX: ChannelMixItem[] = [
  {
    id: 'direct',
    channel: 'Direct Web',
    revenue: 86910,
    orders: 1318,
    sharePct: 47,
    deltaPct: 16.4,
    toneClass: 'bg-brand-600',
    strokeVar: 'var(--brand-600)',
  },
  {
    id: 'b2b',
    channel: 'B2B Wholesale',
    revenue: 51780,
    orders: 482,
    sharePct: 28,
    deltaPct: 11.2,
    toneClass: 'bg-brand-400',
    strokeVar: 'var(--brand-400)',
  },
  {
    id: 'mobile',
    channel: 'Mobile App',
    revenue: 31440,
    orders: 746,
    sharePct: 17,
    deltaPct: 19.8,
    toneClass: 'bg-slate-800 dark:bg-neutral-300',
    strokeVar: 'var(--chart-3)',
  },
  {
    id: 'market',
    channel: 'Marketplace',
    revenue: 14790,
    orders: 300,
    sharePct: 8,
    deltaPct: -2.4,
    toneClass: 'bg-slate-400 dark:bg-neutral-500',
    strokeVar: 'var(--chart-5)',
  },
];

export const CATEGORY_SALES: CategorySalesItem[] = [
  { category: 'Thermal Print Hardware', skus: 24, revenue: 74200, sharePct: 40, deltaPct: 14.2 },
  { category: 'RFID & Cold-Chain Sensors', skus: 18, revenue: 51800, sharePct: 28, deltaPct: 18.6 },
  { category: 'Direct Thermal Label Media', skus: 42, revenue: 38920, sharePct: 21, deltaPct: 9.4 },
  { category: 'Insulated Packaging Kits', skus: 15, revenue: 20000, sharePct: 11, deltaPct: 5.1 },
];

export const CONVERSION_FUNNEL: FunnelStep[] = [
  { stage: 'Storefront Sessions', count: 68420, conversionPct: 100, dropOffNote: 'Baseline traffic' },
  { stage: 'Product Detail Views', count: 38990, conversionPct: 57.0, dropOffNote: '57.0% view rate' },
  { stage: 'Added to Cart', count: 10940, conversionPct: 16.0, dropOffNote: '28.1% of viewers' },
  { stage: 'Checkout Initiated', count: 4790, conversionPct: 7.0, dropOffNote: '43.8% cart-to-checkout' },
  { stage: 'Completed Orders', count: 2846, conversionPct: 4.16, dropOffNote: '59.4% checkout finish' },
];

// 7 days (Mon..Sun) x 12 two-hour slots (00:00 .. 22:00)
export const ORDER_HEATMAP: { day: string; slots: number[] }[] = [
  { day: 'Mon', slots: [12, 10, 18, 34, 58, 72, 68, 64, 52, 41, 26, 18] },
  { day: 'Tue', slots: [14, 11, 22, 41, 66, 84, 79, 71, 60, 44, 29, 19] },
  { day: 'Wed', slots: [11, 13, 20, 39, 62, 78, 75, 69, 55, 42, 27, 17] },
  { day: 'Thu', slots: [15, 14, 24, 46, 74, 92, 88, 82, 67, 49, 32, 21] },
  { day: 'Fri', slots: [17, 15, 26, 51, 82, 98, 94, 86, 73, 54, 38, 24] },
  { day: 'Sat', slots: [16, 12, 16, 28, 44, 56, 61, 58, 49, 43, 33, 22] },
  { day: 'Sun', slots: [14, 11, 15, 24, 39, 49, 54, 52, 46, 39, 28, 19] },
];

export const INITIAL_INVENTORY_ALERTS: InventoryAlertItem[] = [
  {
    sku: 'SKU-5514-TRM-K',
    name: '300DPI Printhead Module',
    warehouse: 'Munich Bay A',
    onHand: 14,
    reorderPoint: 35,
    capacity: 120,
    velocityPerDay: 9,
    unitCost: 142,
  },
  {
    sku: 'SKU-9910-BIO-X',
    name: 'Biologics Insulated Carton',
    warehouse: 'Zurich Cold-02',
    onHand: 28,
    reorderPoint: 50,
    capacity: 200,
    velocityPerDay: 14,
    unitCost: 34,
  },
  {
    sku: 'SKU-2049-LBL-L',
    name: '4x6 Direct Thermal Roll (24pk)',
    warehouse: 'Frankfurt B-01',
    onHand: 62,
    reorderPoint: 90,
    capacity: 300,
    velocityPerDay: 26,
    unitCost: 48,
  },
  {
    sku: 'SKU-3308-RFD-M',
    name: 'UHF RFID Pallet Tag Reel',
    warehouse: 'Rotterdam C-04',
    onHand: 95,
    reorderPoint: 100,
    capacity: 400,
    velocityPerDay: 21,
    unitCost: 68,
  },
];

export const TOP_PRODUCTS: TopProductItem[] = [
  {
    sku: 'LP-TH300-PRO',
    name: 'LabelPress 300DPI Desktop Unit',
    category: 'Thermal Hardware',
    unitPrice: 389,
    unitsSold: 148,
    revenue: 57572,
    marginPct: 44.2,
    trendPct: 18.4,
    stockState: 'In Stock',
    iconKind: 'printer',
  },
  {
    sku: 'CS-TEMP-4G',
    name: 'CryoSense Telemetry Logger',
    category: 'Cold-Chain Sensors',
    unitPrice: 129,
    unitsSold: 294,
    revenue: 37926,
    marginPct: 49.0,
    trendPct: 22.1,
    stockState: 'In Stock',
    iconKind: 'sensor',
  },
  {
    sku: 'RF-UHF-2000',
    name: 'UHF RFID Pallet Tag Spool',
    category: 'RFID & Tracking',
    unitPrice: 84,
    unitsSold: 386,
    revenue: 32424,
    marginPct: 38.5,
    trendPct: 9.7,
    stockState: 'Low Stock',
    iconKind: 'rfid',
  },
  {
    sku: 'TM-4X6-CASE',
    name: 'Direct Thermal 4x6 Case (24 Rolls)',
    category: 'Label Media',
    unitPrice: 54,
    unitsSold: 612,
    revenue: 33048,
    marginPct: 35.8,
    trendPct: 12.3,
    stockState: 'In Stock',
    iconKind: 'media',
  },
];

export const INITIAL_ECOMMERCE_ORDERS: EcommerceOrder[] = [
  {
    id: 'ORD-94821',
    customer: 'Hannah Lindqvist',
    company: 'Nordic Pharma Logistics',
    email: 'h.lindqvist@nordicpharma.se',
    channel: 'B2B Wholesale',
    region: 'eu',
    itemsCount: 14,
    total: 2486.0,
    status: 'Fulfilled',
    paymentMethod: 'SEPA Corporate Net-30',
    placedAt: 'Today, 08:54',
    shippingCity: 'Stockholm, SE',
    carrier: 'DHL Express',
    trackingCode: 'DHL-88412093SE',
    lineItems: [
      { sku: 'LP-TH300-PRO', name: 'LabelPress 300DPI Desktop Unit', qty: 4, unitPrice: 389 },
      { sku: 'TM-4X6-CASE', name: 'Direct Thermal 4x6 Case (24 Rolls)', qty: 10, unitPrice: 54 },
      { sku: 'CS-TEMP-4G', name: 'CryoSense Telemetry Logger', qty: 3, unitPrice: 129 },
    ],
  },
  {
    id: 'ORD-94820',
    customer: 'Marcus Vance',
    company: 'Cascade Cold Freight',
    email: 'mvance@cascadefreight.io',
    channel: 'Direct Web',
    region: 'na',
    itemsCount: 6,
    total: 912.5,
    status: 'Processing',
    paymentMethod: 'Visa Corporate ···4821',
    placedAt: 'Today, 08:31',
    shippingCity: 'Portland, US',
    carrier: 'UPS Priority',
    trackingCode: '1Z999AA10123456',
    lineItems: [
      { sku: 'CS-TEMP-4G', name: 'CryoSense Telemetry Logger', qty: 5, unitPrice: 129 },
      { sku: 'RF-UHF-2000', name: 'UHF RFID Pallet Tag Spool', qty: 3, unitPrice: 89.17 },
    ],
  },
  {
    id: 'ORD-94819',
    customer: 'Kenji Takahashi',
    company: 'Osaka MedSupply Co.',
    email: 'takahashi@osakamed.jp',
    channel: 'B2B Wholesale',
    region: 'apac',
    itemsCount: 22,
    total: 3640.0,
    status: 'Shipped',
    paymentMethod: 'Wire · Verified',
    placedAt: 'Today, 07:48',
    shippingCity: 'Osaka, JP',
    carrier: 'FedEx International',
    trackingCode: 'FX-7712049881',
    lineItems: [
      { sku: 'LP-TH300-PRO', name: 'LabelPress 300DPI Desktop Unit', qty: 8, unitPrice: 389 },
      { sku: 'TM-4X6-CASE', name: 'Direct Thermal 4x6 Case (24 Rolls)', qty: 14, unitPrice: 37.71 },
    ],
  },
  {
    id: 'ORD-94818',
    customer: 'Claire Beaumont',
    company: 'Atelier Verre',
    email: 'claire@atelierverre.fr',
    channel: 'Mobile App',
    region: 'eu',
    itemsCount: 3,
    total: 243.0,
    status: 'Fulfilled',
    paymentMethod: 'Apple Pay ···1904',
    placedAt: 'Today, 07:12',
    shippingCity: 'Lyon, FR',
    carrier: 'Chronopost',
    trackingCode: 'CP-44901288FR',
    lineItems: [
      { sku: 'TM-4X6-CASE', name: 'Direct Thermal 4x6 Case (24 Rolls)', qty: 3, unitPrice: 54 },
      { sku: 'RF-UHF-2000', name: 'UHF RFID Pallet Tag Spool', qty: 1, unitPrice: 81 },
    ],
  },
  {
    id: 'ORD-94817',
    customer: 'Devon Brooks',
    company: 'Redwood Fulfill Hub',
    email: 'dbrooks@redwoodhub.com',
    channel: 'Marketplace',
    region: 'na',
    itemsCount: 2,
    total: 443.0,
    status: 'Refunded',
    paymentMethod: 'Mastercard ···9032',
    placedAt: 'Yesterday, 19:22',
    shippingCity: 'Austin, US',
    carrier: 'USPS Priority',
    trackingCode: '940011189922384',
    lineItems: [
      { sku: 'LP-TH300-PRO', name: 'LabelPress 300DPI Desktop Unit', qty: 1, unitPrice: 389 },
      { sku: 'TM-4X6-CASE', name: 'Direct Thermal 4x6 Case (24 Rolls)', qty: 1, unitPrice: 54 },
    ],
  },
  {
    id: 'ORD-94816',
    customer: 'Elena Rossi',
    company: 'Milano BioCare',
    email: 'e.rossi@milanobiocare.it',
    channel: 'Direct Web',
    region: 'eu',
    itemsCount: 9,
    total: 1416.0,
    status: 'Shipped',
    paymentMethod: 'Amex Corporate ···3310',
    placedAt: 'Yesterday, 16:40',
    shippingCity: 'Milan, IT',
    carrier: 'DHL Freight',
    trackingCode: 'DHL-55209114IT',
    lineItems: [
      { sku: 'CS-TEMP-4G', name: 'CryoSense Telemetry Logger', qty: 8, unitPrice: 129 },
      { sku: 'LP-TH300-PRO', name: 'LabelPress 300DPI Desktop Unit', qty: 1, unitPrice: 384 },
    ],
  },
  {
    id: 'ORD-94815',
    customer: 'Priya Nair',
    company: 'Apex ColdStor SG',
    email: 'pnair@apexcoldstor.sg',
    channel: 'Direct Web',
    region: 'apac',
    itemsCount: 11,
    total: 1298.0,
    status: 'Processing',
    paymentMethod: 'Stripe Link ···6621',
    placedAt: 'Yesterday, 14:15',
    shippingCity: 'Singapore, SG',
    carrier: 'DHL Express',
    trackingCode: 'DHL-99201442SG',
    lineItems: [
      { sku: 'RF-UHF-2000', name: 'UHF RFID Pallet Tag Spool', qty: 10, unitPrice: 84 },
      { sku: 'LP-TH300-PRO', name: 'LabelPress 300DPI Desktop Unit', qty: 1, unitPrice: 458 },
    ],
  },
  {
    id: 'ORD-94814',
    customer: 'Liam O’Connor',
    company: 'Emerald Craft Roasters',
    email: 'liam@emeraldroast.ie',
    channel: 'Mobile App',
    region: 'eu',
    itemsCount: 5,
    total: 522.0,
    status: 'Fulfilled',
    paymentMethod: 'Visa ···7128',
    placedAt: 'Yesterday, 11:08',
    shippingCity: 'Dublin, IE',
    carrier: 'DPD Air',
    trackingCode: 'DPD-33812904IE',
    lineItems: [
      { sku: 'TM-4X6-CASE', name: 'Direct Thermal 4x6 Case (24 Rolls)', qty: 6, unitPrice: 54 },
      { sku: 'CS-TEMP-4G', name: 'CryoSense Telemetry Logger', qty: 1, unitPrice: 198 },
    ],
  },
];

export const COHORT_MATRIX: CohortRow[] = [
  { cohort: 'Jul 2026', customers: 412, months: [100, 58, 46, 41, 38, 36] },
  { cohort: 'Aug 2026', customers: 468, months: [100, 61, 49, 44, 41, null] },
  { cohort: 'Sep 2026', customers: 519, months: [100, 64, 52, 47, null, null] },
  { cohort: 'Oct 2026', customers: 584, months: [100, 67, 55, null, null, null] },
  { cohort: 'Nov 2026', customers: 642, months: [100, 69, null, null, null, null] },
  { cohort: 'Dec 2026', customers: 710, months: [100, null, null, null, null, null] },
];

export const STORE_EVENTS: StoreEventItem[] = [
  {
    id: 'evt-1',
    title: 'Stripe Payout #SP-4410 Settled',
    detail: 'Cleared to Treasury Operating Account ····4092',
    amount: '+$42,180.00',
    timestamp: '08:58',
    tone: 'nominal',
  },
  {
    id: 'evt-2',
    title: 'Wholesale Invoice Paid',
    detail: 'Nordic Pharma Logistics · ORD-94821',
    amount: '+$2,486.00',
    timestamp: '08:54',
    tone: 'brand',
  },
  {
    id: 'evt-3',
    title: 'Low-Stock Threshold Triggered',
    detail: 'SKU-5514-TRM-K dropped to 14 units in Munich Bay A',
    timestamp: '08:21',
    tone: 'warning',
  },
  {
    id: 'evt-4',
    title: 'RMA Return Authorized',
    detail: 'ORD-94817 · Redwood Fulfill Hub (Damaged carrier box)',
    amount: '-$443.00',
    timestamp: '07:42',
    tone: 'neutral',
  },
  {
    id: 'evt-5',
    title: 'Carrier Manifest Synced',
    detail: '184 parcels handed off to DHL Freight & UPS Priority',
    timestamp: '06:30',
    tone: 'nominal',
  },
];
