export type NavSection = 'overview' | 'controls' | 'data' | 'navigation' | 'shadcn' | 'ecommerce' | 'colorful' | 'tokens';

export type ColorThemeId = 'vermilion' | 'cobalt' | 'emerald' | 'teal' | 'amber' | 'graphite';

export interface ColorThemePreset {
  id: ColorThemeId;
  name: string;
  subtitle: string;
  swatchHex: string;
  accentHex: string;
  gradStartHex: string;
  scale: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
  };
}

export const COLOR_THEMES: ColorThemePreset[] = [
  {
    id: 'vermilion',
    name: 'Vermilion',
    subtitle: 'LabelPress default studio accent',
    swatchHex: '#C8340D',
    accentHex: '#F54B1E',
    gradStartHex: '#DE3E13',
    scale: {
      50: '#FFF5F2',
      100: '#FFE4DC',
      200: '#FFC5B4',
      300: '#FFA07A',
      400: '#FF7043',
      500: '#F54B1E',
      600: '#C8340D',
      700: '#A32F0E',
      800: '#8B280C',
    },
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    subtitle: 'Freight & precision enterprise blue',
    swatchHex: '#1D4ED8',
    accentHex: '#3B82F6',
    gradStartHex: '#2563EB',
    scale: {
      50: '#EFF6FF',
      100: '#DBEAFE',
      200: '#BFDBFE',
      300: '#93C5FD',
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#1D4ED8',
      700: '#1E40AF',
      800: '#1E3A8A',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    subtitle: 'Cold-chain & compliance green',
    swatchHex: '#047857',
    accentHex: '#10B981',
    gradStartHex: '#059669',
    scale: {
      50: '#ECFDF5',
      100: '#D1FAE5',
      200: '#A7F3D0',
      300: '#6EE7B7',
      400: '#34D399',
      500: '#10B981',
      600: '#047857',
      700: '#065F46',
      800: '#064E3B',
    },
  },
  {
    id: 'teal',
    name: 'Ocean Teal',
    subtitle: 'Telemetry & logistics routing',
    swatchHex: '#0F766E',
    accentHex: '#14B8A6',
    gradStartHex: '#0D9488',
    scale: {
      50: '#F0FDFA',
      100: '#CCFBF1',
      200: '#99F6E4',
      300: '#5EEAD4',
      400: '#2DD4BF',
      500: '#14B8A6',
      600: '#0F766E',
      700: '#115E59',
      800: '#134E4A',
    },
  },
  {
    id: 'amber',
    name: 'Amber',
    subtitle: 'Industrial warehouse & hardware',
    swatchHex: '#B45309',
    accentHex: '#F59E0B',
    gradStartHex: '#D97706',
    scale: {
      50: '#FFFBEB',
      100: '#FEF3C7',
      200: '#FDE68A',
      300: '#FCD34D',
      400: '#FBBF24',
      500: '#F59E0B',
      600: '#B45309',
      700: '#92400E',
      800: '#78350F',
    },
  },
  {
    id: 'graphite',
    name: 'Graphite',
    subtitle: 'High-contrast monochrome studio',
    swatchHex: '#334155',
    accentHex: '#64748B',
    gradStartHex: '#475569',
    scale: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#334155',
      700: '#1E293B',
      800: '#0F172A',
    },
  },
];

export function getColorThemePreset(id: ColorThemeId): ColorThemePreset {
  return COLOR_THEMES.find((t) => t.id === id) ?? COLOR_THEMES[0];
}

export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export function getBrandColorsForTheme(id: ColorThemeId): ColorToken[] {
  const preset = getColorThemePreset(id);
  return [
    { name: 'Brand 50', token: '--color-brand-50', hex: preset.scale[50], role: 'Subtle tint surface', textDark: true },
    { name: 'Brand 100', token: '--color-brand-100', hex: preset.scale[100], role: 'Active row / selection tint', textDark: true },
    { name: 'Brand 200', token: '--color-brand-200', hex: preset.scale[200], role: 'Soft focus / border accent', textDark: true },
    { name: 'Brand 300', token: '--color-brand-300', hex: preset.scale[300], role: 'Secondary border highlight', textDark: true },
    { name: 'Brand 400', token: '--color-brand-400', hex: preset.scale[400], role: 'Dark-mode accent & hover border', textDark: true },
    { name: 'Brand 500', token: '--color-brand-500', hex: preset.scale[500], role: `Signature ${preset.name.toLowerCase()} accent`, textDark: false },
    { name: 'Brand 600', token: '--color-brand-600', hex: preset.scale[600], role: 'Primary CTA, focus ring, active tab', textDark: false },
    { name: 'Brand 700', token: '--color-brand-700', hex: preset.scale[700], role: 'Primary hover gradient end', textDark: false },
    { name: 'Brand 800', token: '--color-brand-800', hex: preset.scale[800], role: 'Primary active pressed state', textDark: false },
  ];
}

export const BRAND_COLORS: ColorToken[] = getBrandColorsForTheme('vermilion');

export const NEUTRAL_COLORS: ColorToken[] = [
  { name: 'White', token: 'bg-white', hex: '#FFFFFF', role: 'Card top surface & input fill', textDark: true },
  { name: 'Slate 50', token: 'bg-slate-50', hex: '#F8FAFC', role: 'App canvas & card footer gradient', textDark: true },
  { name: 'Slate 100', token: 'bg-slate-100', hex: '#F1F5F9', role: 'Segmented track & table header', textDark: true },
  { name: 'Slate 200', token: 'border-slate-200', hex: '#E2E8F0', role: 'Hairline dividers & card edges', textDark: true },
  { name: 'Slate 300', token: 'border-slate-300', hex: '#CBD5E1', role: 'Input borders & secondary buttons', textDark: true },
  { name: 'Slate 500', token: 'text-slate-500', hex: '#64748B', role: 'Muted metadata & captions', textDark: false },
  { name: 'Slate 700', token: 'text-slate-700', hex: '#334155', role: 'Form labels & secondary text', textDark: false },
  { name: 'Slate 900', token: 'text-slate-900', hex: '#0F172A', role: 'Primary headings & ink', textDark: false },
  { name: 'Obsidian', token: 'stage-grid-dark', hex: '#0A0D14', role: 'Dark inspection stage backdrop', textDark: false },
];

export const SEMANTIC_COLORS: ColorToken[] = [
  { name: 'Emerald 700', token: 'text-emerald-700', hex: '#047857', role: 'Verified / Nominal / Validated', textDark: false },
  { name: 'Emerald 50', token: 'bg-emerald-50', hex: '#ECFDF5', role: 'Success banner surface', textDark: true },
  { name: 'Amber 700', token: 'text-amber-700', hex: '#B45309', role: 'Quarantine / Pending review', textDark: false },
  { name: 'Amber 50', token: 'bg-amber-50', hex: '#FFFBEB', role: 'Warning banner surface', textDark: true },
  { name: 'Red 700', token: 'text-red-700', hex: '#B91C1C', role: 'Exception / Validation failure', textDark: false },
  { name: 'Red 50', token: 'bg-red-50', hex: '#FEF2F2', role: 'Critical alert surface', textDark: true },
];

export type ShipmentStatus = 'Verified' | 'In Transit' | 'Quarantine' | 'Exception';

export interface ShipmentRecord {
  id: string;
  sku: string;
  product: string;
  zone: string;
  carrier: string;
  units: number;
  weightKg: number;
  status: ShipmentStatus;
  updatedAt: string;
}

export const SHIPMENT_RECORDS: ShipmentRecord[] = [
  {
    id: 'INS-8841',
    sku: 'SKU-4092-BLK-M',
    product: 'Cold-Chain Thermal Sensor Pack',
    zone: 'Bay A-04 · Munich Hub',
    carrier: 'DHL Freight',
    units: 240,
    weightKg: 118.4,
    status: 'Verified',
    updatedAt: '09:42 UTC',
  },
  {
    id: 'INS-8842',
    sku: 'SKU-7120-VLV-S',
    product: 'Cryogenic Valve Assembly',
    zone: 'Bay C-12 · Rotterdam',
    carrier: 'Maersk Air',
    units: 64,
    weightKg: 312.0,
    status: 'In Transit',
    updatedAt: '09:38 UTC',
  },
  {
    id: 'INS-8843',
    sku: 'SKU-2049-LBL-L',
    product: 'Direct Thermal 4x6 Roll (Case)',
    zone: 'Bay B-01 · Frankfurt',
    carrier: 'UPS Supply',
    units: 1200,
    weightKg: 540.6,
    status: 'Verified',
    updatedAt: '09:15 UTC',
  },
  {
    id: 'INS-8844',
    sku: 'SKU-9910-BIO-X',
    product: 'Biologics Insulated Carton',
    zone: 'Zone Q-02 · Zurich',
    carrier: 'Swiss WorldCargo',
    units: 18,
    weightKg: 46.2,
    status: 'Quarantine',
    updatedAt: '08:57 UTC',
  },
  {
    id: 'INS-8845',
    sku: 'SKU-3308-RFD-M',
    product: 'UHF RFID Pallet Tag Batch',
    zone: 'Bay A-09 · Munich Hub',
    carrier: 'FedEx Priority',
    units: 850,
    weightKg: 29.8,
    status: 'Verified',
    updatedAt: '08:44 UTC',
  },
  {
    id: 'INS-8846',
    sku: 'SKU-5514-TRM-K',
    product: 'Barcode Printhead Module 300DPI',
    zone: 'Dock D-07 · Antwerp',
    carrier: 'DB Schenker',
    units: 12,
    weightKg: 19.5,
    status: 'Exception',
    updatedAt: '08:21 UTC',
  },
  {
    id: 'INS-8847',
    sku: 'SKU-6281-PAL-XL',
    product: 'Insulated Pallet Liner Kit',
    zone: 'Bay B-06 · Frankfurt',
    carrier: 'DHL Freight',
    units: 180,
    weightKg: 412.5,
    status: 'In Transit',
    updatedAt: '08:05 UTC',
  },
  {
    id: 'INS-8848',
    sku: 'SKU-1180-SCN-P',
    product: 'Rugged 2D Area Imager Kit',
    zone: 'Bay A-02 · Munich Hub',
    carrier: 'UPS Supply',
    units: 45,
    weightKg: 34.1,
    status: 'Verified',
    updatedAt: '07:49 UTC',
  },
];

export interface ThroughputPoint {
  label: string;
  volume: number;
  slaPct: number;
}

export const THROUGHPUT_DATA: Record<'7D' | '30D' | '90D', ThroughputPoint[]> = {
  '7D': [
    { label: 'Mon', volume: 1240, slaPct: 99.1 },
    { label: 'Tue', volume: 1480, slaPct: 99.4 },
    { label: 'Wed', volume: 1390, slaPct: 99.2 },
    { label: 'Thu', volume: 1620, slaPct: 99.6 },
    { label: 'Fri', volume: 1710, slaPct: 99.5 },
    { label: 'Sat', volume: 980, slaPct: 99.8 },
    { label: 'Sun', volume: 860, slaPct: 99.7 },
  ],
  '30D': [
    { label: 'Wk 1', volume: 7820, slaPct: 99.0 },
    { label: 'Wk 2', volume: 8410, slaPct: 99.3 },
    { label: 'Wk 3', volume: 8950, slaPct: 99.5 },
    { label: 'Wk 4', volume: 9280, slaPct: 99.6 },
  ],
  '90D': [
    { label: 'Oct', volume: 31400, slaPct: 98.9 },
    { label: 'Nov', volume: 34800, slaPct: 99.2 },
    { label: 'Dec', volume: 37650, slaPct: 99.5 },
  ],
};

export function getDesignTokensExport(id: ColorThemeId): string {
  const preset = getColorThemePreset(id);
  return `/* IntoShip UI — ${preset.name} Theme Design Tokens */
:root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  --brand-50: ${preset.scale[50].toLowerCase()};
  --brand-100: ${preset.scale[100].toLowerCase()};
  --brand-200: ${preset.scale[200].toLowerCase()};
  --brand-300: ${preset.scale[300].toLowerCase()};
  --brand-400: ${preset.scale[400].toLowerCase()};
  --brand-500: ${preset.scale[500].toLowerCase()};
  --brand-600: ${preset.scale[600].toLowerCase()};
  --brand-700: ${preset.scale[700].toLowerCase()};
  --brand-800: ${preset.scale[800].toLowerCase()};
  --brand-grad-start: ${preset.gradStartHex.toLowerCase()};

  --primary: var(--brand-600);
  --ring: var(--brand-600);
  --surface-canvas: #f8fafc;
  --surface-card: linear-gradient(#ffffff, #fcfdfe);
  --surface-track: linear-gradient(#eaeff5, #f1f5f9);
  --border-card: rgba(203, 213, 225, 0.88);
  --ink-primary: #0f172a;
  --ink-muted: #64748b;
}`;
}

export const DESIGN_TOKENS_EXPORT = getDesignTokensExport('vermilion');
