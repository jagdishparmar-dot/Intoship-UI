import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BellRing,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  CreditCard,
  Flame,
  Info,
  Layers,
  Lock,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp,
  Webhook,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import type { ColorThemeId } from '../data/showcaseData';

interface ColorfulShowcaseProps {
  colorTheme: ColorThemeId;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

type SurfaceTreatment = 'gradient' | 'tinted' | 'glass';
type TabKey = 'overview' | 'analytics' | 'automation' | 'billing' | 'security';
type BillingCycle = 'monthly' | 'annual';
type PlanTier = 'starter' | 'growth' | 'scale';

interface HueSpec {
  id: string;
  label: string;
  subtitle: string;
  solidBg: string;
  tintedBg: string;
  outlineCls: string;
  dotColor: string;
}

const SPECTRUM_HUES: HueSpec[] = [
  {
    id: 'brand',
    label: 'Active Theme',
    subtitle: 'Synced variable',
    solidBg: 'studio-btn-primary text-white',
    tintedBg:
      'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-brand-500/35 hover:bg-brand-100/80 dark:hover:bg-brand-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-brand-700 dark:text-brand-300 border border-brand-300 dark:border-brand-500/40 hover:bg-brand-50/70 dark:hover:bg-brand-500/15',
    dotColor: 'bg-brand-600',
  },
  {
    id: 'cobalt',
    label: 'Cobalt Blue',
    subtitle: 'Analytics & flow',
    solidBg:
      'bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow-[inset_0_1px_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(37,99,235,0.45)] hover:from-blue-600 hover:to-blue-700',
    tintedBg:
      'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-500/35 hover:bg-blue-100/80 dark:hover:bg-blue-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-500/40 hover:bg-blue-50/70 dark:hover:bg-blue-500/15',
    dotColor: 'bg-blue-600',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    subtitle: 'Nominal & verified',
    solidBg:
      'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-[inset_0_1px_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(5,150,105,0.45)] hover:from-emerald-600 hover:to-emerald-700',
    tintedBg:
      'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/35 hover:bg-emerald-100/80 dark:hover:bg-emerald-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/40 hover:bg-emerald-50/70 dark:hover:bg-emerald-500/15',
    dotColor: 'bg-emerald-600',
  },
  {
    id: 'violet',
    label: 'Indigo Violet',
    subtitle: 'Rules & automation',
    solidBg:
      'bg-gradient-to-b from-violet-500 to-indigo-600 text-white shadow-[inset_0_1px_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(99,102,241,0.45)] hover:from-violet-600 hover:to-indigo-700',
    tintedBg:
      'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/35 hover:bg-indigo-100/80 dark:hover:bg-indigo-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-500/40 hover:bg-indigo-50/70 dark:hover:bg-indigo-500/15',
    dotColor: 'bg-indigo-600',
  },
  {
    id: 'amber',
    label: 'Solar Amber',
    subtitle: 'Priority & review',
    solidBg:
      'bg-gradient-to-b from-amber-500 to-orange-600 text-white shadow-[inset_0_1px_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(217,119,6,0.45)] hover:from-amber-600 hover:to-orange-700',
    tintedBg:
      'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200/90 dark:border-amber-500/35 hover:bg-amber-100/80 dark:hover:bg-amber-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 hover:bg-amber-50/70 dark:hover:bg-amber-500/15',
    dotColor: 'bg-amber-500',
  },
  {
    id: 'rose',
    label: 'Crimson Rose',
    subtitle: 'Alerts & destructive',
    solidBg:
      'bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-[inset_0_1px_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(225,29,72,0.45)] hover:from-rose-600 hover:to-rose-700',
    tintedBg:
      'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-500/35 hover:bg-rose-100/80 dark:hover:bg-rose-500/25',
    outlineCls:
      'bg-white/80 dark:bg-white/[0.04] backdrop-blur-sm text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-500/40 hover:bg-rose-50/70 dark:hover:bg-rose-500/15',
    dotColor: 'bg-rose-600',
  },
];

const SMOOTH_TABS: { id: TabKey; label: string; colorCls: string; icon: typeof Layers }[] = [
  { id: 'overview', label: 'Overview', colorCls: 'text-brand-600 dark:text-brand-400', icon: Layers },
  { id: 'analytics', label: 'Analytics', colorCls: 'text-blue-600 dark:text-blue-400', icon: Activity },
  { id: 'automation', label: 'Automation', colorCls: 'text-indigo-600 dark:text-indigo-400', icon: Workflow },
  { id: 'billing', label: 'Billing', colorCls: 'text-emerald-600 dark:text-emerald-400', icon: CreditCard },
  { id: 'security', label: 'Security', colorCls: 'text-amber-600 dark:text-amber-400', icon: Lock },
];

const TAB_SUMMARIES: Record<TabKey, { title: string; detail: string; accent: string }> = {
  overview: {
    title: 'Unified Multi-Hue Workspace',
    detail: 'Shared-layout spring pills glide at 60fps using compositor transforms and translucent surface washes.',
    accent: 'from-brand-500/10 via-blue-500/5 to-transparent border-brand-200/70 dark:border-brand-500/25',
  },
  analytics: {
    title: 'Cobalt Telemetry Stream',
    detail: 'Cool blue gradients separate analytical projections from operational actions with clear hierarchy.',
    accent: 'from-blue-500/12 via-cyan-500/5 to-transparent border-blue-200/80 dark:border-blue-500/30',
  },
  automation: {
    title: 'Indigo Workflow Engine',
    detail: 'Violet-indigo accents anchor programmable triggers, webhook routing rules, and event pipelines.',
    accent: 'from-indigo-500/12 via-violet-500/5 to-transparent border-indigo-200/80 dark:border-indigo-500/30',
  },
  billing: {
    title: 'Emerald Settlement & Plans',
    detail: 'High-trust emerald tones reinforce financial settlement, usage headroom, and annual savings.',
    accent: 'from-emerald-500/12 via-teal-500/5 to-transparent border-emerald-200/80 dark:border-emerald-500/30',
  },
  security: {
    title: 'Amber & Rose Guardrails',
    detail: 'Warm amber and crimson states communicate policy boundaries, key rotation, and audit checks.',
    accent: 'from-amber-500/12 via-orange-500/5 to-transparent border-amber-200/80 dark:border-amber-500/30',
  },
};

const BENTO_TILES = [
  {
    id: 'webhooks',
    title: 'Real-Time Webhooks',
    metric: '99.98% delivered',
    description: 'Signed JSON payloads routed to edge endpoints with automatic exponential retry.',
    icon: Webhook,
    surface:
      'bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/70 dark:from-cyan-500/15 dark:via-neutral-900/60 dark:to-sky-500/10 border-cyan-200/80 dark:border-cyan-500/30',
    iconBox: 'bg-cyan-600 text-white shadow-[0_4px_10px_-2px_rgba(8,145,178,0.45)]',
    accentText: 'text-cyan-700 dark:text-cyan-300',
  },
  {
    id: 'routing',
    title: 'Smart Carrier Routing',
    metric: '14ms rule eval',
    description: 'Dynamic rate-shopping across 28 regional carriers using live SLA telemetry.',
    icon: Zap,
    surface:
      'bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 dark:from-indigo-500/15 dark:via-neutral-900/60 dark:to-violet-500/10 border-indigo-200/80 dark:border-indigo-500/30',
    iconBox: 'bg-indigo-600 text-white shadow-[0_4px_10px_-2px_rgba(79,70,229,0.45)]',
    accentText: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    id: 'coldchain',
    title: 'Cold-Chain Guard',
    metric: '2.1°C nominal',
    description: 'Continuous thermal threshold verification with instant excursion escalation.',
    icon: ShieldCheck,
    surface:
      'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-500/15 dark:via-neutral-900/60 dark:to-teal-500/10 border-emerald-200/80 dark:border-emerald-500/30',
    iconBox: 'bg-emerald-600 text-white shadow-[0_4px_10px_-2px_rgba(5,150,105,0.45)]',
    accentText: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    id: 'studio',
    title: 'Adaptive Theme Studio',
    metric: '6 color ramps',
    description: 'Every token, button gradient, and focus ring reacts seamlessly to active theme presets.',
    icon: Flame,
    surface:
      'bg-gradient-to-br from-brand-50/95 via-white to-brand-100/40 dark:from-brand-500/20 dark:via-neutral-900/60 dark:to-brand-500/10 border-brand-200/80 dark:border-brand-500/35',
    iconBox: 'bg-brand-600 text-white shadow-[0_4px_10px_-2px_rgba(var(--brand-600-rgb),0.45)]',
    accentText: 'text-brand-700 dark:text-brand-300',
  },
];

const PLAN_OPTIONS: {
  id: PlanTier;
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  quota: string;
  ringCls: string;
  badgeText: string;
}[] = [
  {
    id: 'starter',
    name: 'Studio Core',
    tagline: 'For focused product & design teams',
    monthly: 39,
    annual: 31,
    quota: '25k events / mo',
    ringCls: 'border-blue-500/70 bg-blue-50/60 dark:bg-blue-500/12',
    badgeText: 'text-blue-700 dark:text-blue-300',
  },
  {
    id: 'growth',
    name: 'Growth Spectrum',
    tagline: 'Multi-region routing & live webhooks',
    monthly: 99,
    annual: 79,
    quota: '250k events / mo',
    ringCls: 'border-indigo-500/80 bg-indigo-50/70 dark:bg-indigo-500/15',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    id: 'scale',
    name: 'Enterprise Scale',
    tagline: 'Dedicated SLA & custom theme tokens',
    monthly: 249,
    annual: 199,
    quota: 'Unlimited events',
    ringCls: 'border-emerald-500/70 bg-emerald-50/60 dark:bg-emerald-500/12',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
  },
];

const STACKED_MONTHS = [
  { month: 'Jul', web: 38, mobile: 24, api: 18, partner: 12 },
  { month: 'Aug', web: 44, mobile: 28, api: 22, partner: 15 },
  { month: 'Sep', web: 41, mobile: 31, api: 26, partner: 14 },
  { month: 'Oct', web: 52, mobile: 35, api: 29, partner: 19 },
  { month: 'Nov', web: 58, mobile: 41, api: 34, partner: 22 },
  { month: 'Dec', web: 66, mobile: 46, api: 39, partner: 25 },
];

const SERIES_CONFIG = [
  { key: 'web' as const, label: 'Web Studio', color: 'bg-blue-500', textCls: 'text-blue-700 dark:text-blue-300' },
  { key: 'mobile' as const, label: 'Mobile SDK', color: 'bg-indigo-500', textCls: 'text-indigo-700 dark:text-indigo-300' },
  { key: 'api' as const, label: 'Edge API', color: 'bg-emerald-500', textCls: 'text-emerald-700 dark:text-emerald-300' },
  { key: 'partner' as const, label: 'Partner Sync', color: 'bg-amber-500', textCls: 'text-amber-700 dark:text-amber-300' },
];

const TEAM_FILTERS = [
  { id: 'design', name: 'Design Systems', initials: 'DS', color: 'bg-indigo-600 text-white' },
  { id: 'commerce', name: 'Commerce Core', initials: 'CC', color: 'bg-emerald-600 text-white' },
  { id: 'infra', name: 'Edge Telemetry', initials: 'ET', color: 'bg-cyan-600 text-white' },
  { id: 'print', name: 'Thermal Spooler', initials: 'TS', color: 'bg-amber-600 text-white' },
  { id: 'sec', name: 'Compliance Ops', initials: 'CO', color: 'bg-rose-600 text-white' },
];

const INITIAL_WORKFLOWS = [
  {
    id: 'wf-1',
    title: 'Auto-Scale Webhook Workers',
    category: 'Edge Runtime · Blue Channel',
    enabled: true,
    latency: '14 ms',
    steps: ['Receive burst payload (>500 req/s)', 'Provision warm edge isolate', 'Emit telemetry digest to Slack'],
    accentBg: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30',
    iconBg: 'bg-blue-600 text-white',
  },
  {
    id: 'wf-2',
    title: 'Smart Inventory Rebalance',
    category: 'Fulfillment · Emerald Channel',
    enabled: true,
    latency: '32 ms',
    steps: ['Detect hub below 20% safety stock', 'Reserve cross-dock pallet transfer', 'Notify regional bay lead'],
    accentBg: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    iconBg: 'bg-emerald-600 text-white',
  },
  {
    id: 'wf-3',
    title: 'Fraud & Chargeback Shield',
    category: 'Risk Policy · Violet Channel',
    enabled: false,
    latency: '9 ms',
    steps: ['Score velocity & BIN mismatch', 'Hold high-risk fulfillment batch', 'Require 3DS verification prompt'],
    accentBg: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30',
    iconBg: 'bg-indigo-600 text-white',
  },
];

const SPRING_TRANSITION = { type: 'spring' as const, stiffness: 420, damping: 32 };

export function ColorfulShowcase({ colorTheme, onNotify }: ColorfulShowcaseProps) {
  const [treatment, setTreatment] = useState<SurfaceTreatment>('gradient');
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [activeBentoId, setActiveBentoId] = useState<string>('webhooks');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('growth');

  // Stacked chart toggles & hover
  const [enabledSeries, setEnabledSeries] = useState<Record<'web' | 'mobile' | 'api' | 'partner', boolean>>({
    web: true,
    mobile: true,
    api: true,
    partner: true,
  });
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  // Quota progress simulation
  const [quotaBoost, setQuotaBoost] = useState(0);

  // Interactive chips & banners & expandable workflows
  const [selectedTeams, setSelectedTeams] = useState<string[]>(['design', 'commerce']);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [workflows, setWorkflows] = useState(INITIAL_WORKFLOWS);
  const [expandedWorkflowId, setExpandedWorkflowId] = useState<string | null>('wf-1');

  const activeBento = BENTO_TILES.find((b) => b.id === activeBentoId) ?? BENTO_TILES[0];

  const maxStackedTotal = Math.max(
    1,
    ...STACKED_MONTHS.map(
      (m) =>
        (enabledSeries.web ? m.web : 0) +
        (enabledSeries.mobile ? m.mobile : 0) +
        (enabledSeries.api ? m.api : 0) +
        (enabledSeries.partner ? m.partner : 0)
    )
  );

  const toggleSeries = (key: 'web' | 'mobile' | 'api' | 'partner') => {
    setEnabledSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next.web && !next.mobile && !next.api && !next.partner) {
        return prev;
      }
      return next;
    });
  };

  const toggleTeam = (id: string) => {
    setSelectedTeams((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  const toggleWorkflowEnabled = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w;
        const next = !w.enabled;
        onNotify(
          w.title,
          next ? 'Workflow automation activated.' : 'Workflow automation paused.',
          next ? 'success' : 'info'
        );
        return { ...w, enabled: next };
      })
    );
  };

  const quotaBars = [
    { label: 'Cloud Object Storage', used: 68, max: 100 + quotaBoost, unit: 'GB', barCls: 'from-blue-500 to-cyan-500' },
    { label: 'Edge Webhook Events', used: 142, max: 200 + quotaBoost * 2, unit: 'k', barCls: 'from-indigo-500 to-violet-500' },
    { label: 'Thermal Print Renders', used: 84, max: 120 + quotaBoost, unit: 'k', barCls: 'from-emerald-500 to-teal-500' },
    { label: 'Audit Retention Vault', used: 39, max: 50 + Math.round(quotaBoost * 0.5), unit: 'GB', barCls: 'from-amber-500 to-orange-500' },
  ];

  const semanticAlerts = [
    {
      id: 'al-indigo',
      title: 'Edge Routing Upgraded',
      message: 'Smart carrier selection reduced average European label latency by 18ms.',
      cls: 'border-indigo-200/90 dark:border-indigo-500/35 bg-gradient-to-r from-indigo-50/90 via-indigo-50/40 to-white dark:from-indigo-500/15 dark:via-indigo-500/5 dark:to-transparent text-indigo-950 dark:text-indigo-100',
      iconCls: 'text-indigo-600 dark:text-indigo-400',
      Icon: Info,
    },
    {
      id: 'al-emerald',
      title: 'Settlement Verified',
      message: 'All 14 regional payouts balanced cleanly against Q4 ledger snapshots.',
      cls: 'border-emerald-200/90 dark:border-emerald-500/35 bg-gradient-to-r from-emerald-50/90 via-emerald-50/40 to-white dark:from-emerald-500/15 dark:via-emerald-500/5 dark:to-transparent text-emerald-950 dark:text-emerald-100',
      iconCls: 'text-emerald-600 dark:text-emerald-400',
      Icon: CheckCircle2,
    },
    {
      id: 'al-amber',
      title: 'Burst Capacity Approaching',
      message: 'Frankfurt thermal spooler hit 82% peak queue depth during morning dispatch.',
      cls: 'border-amber-200/90 dark:border-amber-500/35 bg-gradient-to-r from-amber-50/90 via-amber-50/40 to-white dark:from-amber-500/15 dark:via-amber-500/5 dark:to-transparent text-amber-950 dark:text-amber-100',
      iconCls: 'text-amber-600 dark:text-amber-400',
      Icon: AlertTriangle,
    },
  ];

  return (
    <section
      id="section-colorful"
      aria-label="Colorful Modern Smooth UI Showcase"
      className="scroll-mt-20 space-y-6"
    >
      {/* Top Spectrum Header & Treatment Selector */}
      <div className="relative overflow-hidden studio-card rounded-2xl p-5 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-brand-500/15 via-indigo-500/10 to-cyan-500/10 blur-3xl"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
              <span className="font-semibold text-slate-900 dark:text-neutral-100">Spectrum Surface Lab</span>
              <span aria-hidden="true">·</span>
              <span>Spring Motion &amp; Multi-Hue Pattern</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono uppercase">{colorTheme} base</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 text-balance">
              Colorful Modern UI Components
            </h2>
            <p className="text-sm text-slate-600 dark:text-neutral-400">
              Multi-hue gradients, translucent surface washes, and spring-interpolated state transitions built directly on our hairline card &amp; tabular typography architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Button surface treatment"
              className="studio-track inline-flex items-center gap-0.5 p-1 rounded-xl"
            >
              {(
                [
                  { id: 'gradient', label: 'Gradient' },
                  { id: 'tinted', label: 'Soft Tint' },
                  { id: 'glass', label: 'Frosted' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTreatment(mode.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    treatment === mode.id
                      ? 'text-slate-900 dark:text-neutral-50'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {treatment === mode.id && (
                    <motion.span
                      layoutId="colorful-treatment-pill"
                      transition={SPRING_TRANSITION}
                      className="studio-thumb absolute inset-0 rounded-lg -z-0"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onNotify('Spectrum pulse verified', 'All colorful surfaces meet WCAG AA contrast.', 'success')
              }
              className="studio-btn-primary inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Test Feedback</span>
            </button>
          </div>
        </div>
      </div>

      {/* 01. Smooth Spring Navigation Tabs & Multi-Hue Action Matrix */}
      <div id="colorful-actions" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Smooth Motion Tab Bar & Animated Panel */}
        <div className="lg:col-span-5 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              01. Spring-Gliding Segmented Tabs
            </h3>
            <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400">layoutId</span>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div
              role="tablist"
              aria-label="Smooth spring navigation tabs"
              className="studio-track p-1 rounded-xl flex items-center gap-1 overflow-x-auto"
            >
              {SMOOTH_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 min-w-fit inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'text-slate-900 dark:text-neutral-50'
                        : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="colorful-smooth-tab"
                        transition={SPRING_TRANSITION}
                        className="studio-thumb absolute inset-0 rounded-lg"
                      />
                    )}
                    <Icon className={`relative z-10 w-3.5 h-3.5 ${active ? tab.colorCls : ''}`} aria-hidden="true" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-xl border bg-gradient-to-br p-4 space-y-1.5 ${TAB_SUMMARIES[activeTab].accent}`}
              >
                <div className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                  {TAB_SUMMARIES[activeTab].title}
                </div>
                <p className="text-xs text-slate-600 dark:text-neutral-300 leading-relaxed">
                  {TAB_SUMMARIES[activeTab].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Multi-Hue Tactile Button Spectrum */}
        <div className="lg:col-span-7 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                Multi-Hue Action Matrix
              </h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Switch treatment above (Gradient / Soft Tint / Frosted) and click any hue
              </p>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 capitalize">
              {treatment}
            </span>
          </div>

          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 flex-1 items-center">
            {SPECTRUM_HUES.map((hue) => {
              const btnCls =
                treatment === 'gradient'
                  ? hue.solidBg
                  : treatment === 'tinted'
                    ? hue.tintedBg
                    : hue.outlineCls;
              return (
                <motion.button
                  key={hue.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  onClick={() =>
                    onNotify(`${hue.label} triggered`, `Executed ${treatment} style action (${hue.subtitle}).`, 'info')
                  }
                  className={`h-12 px-3.5 rounded-xl flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${btnCls}`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{hue.label}</div>
                    <div className="text-[11px] opacity-80 truncate">{hue.subtitle}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 02. Vibrant Multi-Hue KPI Cards & Progress Rings */}
      <div id="colorful-kpis" className="scroll-mt-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Emerald Circular Ring */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-emerald-200/80 dark:border-emerald-500/30 bg-gradient-to-br from-emerald-50/85 via-white to-teal-50/60 dark:from-emerald-500/15 dark:via-neutral-900 dark:to-teal-500/10 p-5 flex items-center justify-between gap-4 shadow-[0_8px_24px_-14px_rgba(5,150,105,0.28)]"
        >
          <div className="space-y-1">
            <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Cloud Sync SLA</div>
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
              94.8%
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>+2.4% uptime</span>
            </div>
          </div>
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 56 56" className="w-14 h-14 -rotate-90" aria-hidden="true">
              <circle cx="28" cy="28" r="22" fill="none" stroke="currentColor" className="text-emerald-200/60 dark:text-white/10" strokeWidth="5" />
              <motion.circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#059669"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 22}
                initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 22 * (1 - 0.948) }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
              95%
            </span>
          </div>
        </motion.div>

        {/* KPI 2: Cobalt Sparkline Card */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-blue-200/80 dark:border-blue-500/30 bg-gradient-to-br from-blue-50/85 via-white to-cyan-50/60 dark:from-blue-500/15 dark:via-neutral-900 dark:to-cyan-500/10 p-5 flex flex-col justify-between gap-3 shadow-[0_8px_24px_-14px_rgba(37,99,235,0.28)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-blue-800 dark:text-blue-300">Monthly Recurring Lift</span>
            <svg width="76" height="24" viewBox="0 0 76 24" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="0,20 15,17 30,19 45,11 60,12 76,3"
              />
            </svg>
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
              $128.4k
            </div>
            <div className="text-xs font-medium text-blue-700 dark:text-blue-300 tabular-nums">
              +$18.2k net new ARR
            </div>
          </div>
        </motion.div>

        {/* KPI 3: Violet Capacity Steps Card */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-50/85 via-white to-violet-50/60 dark:from-indigo-500/15 dark:via-neutral-900 dark:to-violet-500/10 p-5 flex flex-col justify-between gap-3 shadow-[0_8px_24px_-14px_rgba(79,70,229,0.28)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-indigo-800 dark:text-indigo-300">Active Automations</span>
            <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
              18 / 20
            </span>
          </div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
            90% Capacity
          </div>
          <div className="grid grid-cols-10 gap-1" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full ${
                  idx < 9 ? 'bg-indigo-600 dark:bg-indigo-400' : 'bg-indigo-200 dark:bg-white/15'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* KPI 4: Amber Latency Gauge Card */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-amber-200/80 dark:border-amber-500/30 bg-gradient-to-br from-amber-50/85 via-white to-orange-50/60 dark:from-amber-500/15 dark:via-neutral-900 dark:to-orange-500/10 p-5 flex flex-col justify-between gap-3 shadow-[0_8px_24px_-14px_rgba(217,119,6,0.25)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-amber-800 dark:text-amber-300">Edge Response</span>
            <Cpu className="w-4 h-4 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-neutral-50 tabular-nums">
              11.4 ms
            </div>
            <div className="text-xs font-medium text-amber-700 dark:text-amber-400 tabular-nums">
              P95 global dispatch
            </div>
          </div>
        </motion.div>
      </div>

      {/* 03. Interactive Colorful Bento Grid + Smooth Pricing Tier Switcher */}
      <div id="colorful-bento" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left (7 cols): Interactive Spectrum Bento */}
        <div className="lg:col-span-7 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              02. Interactive Color-Coded Bento Tiles
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400">Select tile</span>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BENTO_TILES.map((tile) => {
                const Icon = tile.icon;
                const selected = tile.id === activeBentoId;
                return (
                  <motion.button
                    key={tile.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => setActiveBentoId(tile.id)}
                    className={`text-left rounded-xl border p-4 transition-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${tile.surface} ${
                      selected
                        ? 'ring-2 ring-slate-900/15 dark:ring-white/25 shadow-md'
                        : 'opacity-90 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tile.iconBox}`}>
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className={`font-mono text-[11px] font-semibold tabular-nums ${tile.accentText}`}>
                        {tile.metric}
                      </span>
                    </div>
                    <div className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                      {tile.title}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-300 mt-1 leading-relaxed">
                      {tile.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-slate-900 dark:text-neutral-100 truncate">
                  Active focus: {activeBento.title}
                </span>
                <span className="text-slate-400 dark:text-neutral-500">·</span>
                <span className="font-mono text-slate-600 dark:text-neutral-300 tabular-nums">{activeBento.metric}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNotify(activeBento.title, `Opened configuration for ${activeBento.title} (${activeBento.metric}).`, 'info')
                }
                className="text-xs font-semibold text-brand-700 dark:text-brand-300 hover:underline whitespace-nowrap cursor-pointer"
              >
                Inspect Module →
              </button>
            </div>
          </div>
        </div>

        {/* Right (5 cols): Smooth Billing Cadence & Plan Selector */}
        <div className="lg:col-span-5 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Smooth Plan &amp; Billing Switcher
            </h3>

            <div className="studio-track inline-flex items-center gap-0.5 p-0.5 rounded-lg">
              {(['monthly', 'annual'] as const).map((cycle) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBillingCycle(cycle)}
                  className={`relative px-2.5 py-1 text-xs font-medium rounded-md capitalize whitespace-nowrap cursor-pointer ${
                    billingCycle === cycle
                      ? 'text-slate-900 dark:text-neutral-50'
                      : 'text-slate-600 dark:text-neutral-400'
                  }`}
                >
                  {billingCycle === cycle && (
                    <motion.span
                      layoutId="colorful-billing-pill"
                      transition={SPRING_TRANSITION}
                      className="studio-thumb absolute inset-0 rounded-md"
                    />
                  )}
                  <span className="relative z-10">{cycle === 'annual' ? 'Annual (-20%)' : 'Monthly'}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              {PLAN_OPTIONS.map((plan) => {
                const selected = plan.id === selectedPlan;
                const price = billingCycle === 'annual' ? plan.annual : plan.monthly;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                      selected
                        ? plan.ringCls
                        : 'border-slate-200/80 dark:border-white/10 hover:bg-slate-50/70 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                          {plan.name}
                        </span>
                        <span className={`font-mono text-[11px] font-semibold ${plan.badgeText}`}>
                          {plan.quota}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-neutral-400 truncate mt-0.5">
                        {plan.tagline}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <motion.div
                        key={`${plan.id}-${billingCycle}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16 }}
                        className="font-display text-lg font-bold text-slate-900 dark:text-neutral-50 tabular-nums"
                      >
                        ${price}
                        <span className="text-xs font-normal text-slate-500 dark:text-neutral-400">/mo</span>
                      </motion.div>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                const plan = PLAN_OPTIONS.find((p) => p.id === selectedPlan)!;
                const price = billingCycle === 'annual' ? plan.annual : plan.monthly;
                onNotify('Plan selected', `Activated ${plan.name} at $${price}/mo (${billingCycle}).`, 'success');
              }}
              className="studio-btn-primary w-full h-10 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Apply {PLAN_OPTIONS.find((p) => p.id === selectedPlan)?.name}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 04. Multi-Color Stacked Analytics & Smooth Quota Bars */}
      <div id="colorful-charts" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Multi-Color Interactive Stacked Bar Chart */}
        <div className="lg:col-span-7 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                03. Multi-Series Spectrum Distribution
              </h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Toggle series chips to isolate channels with smooth spring height transitions
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {SERIES_CONFIG.map((s) => {
                const active = enabledSeries[s.key];
                return (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSeries(s.key)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-white/[0.08] border-slate-200 dark:border-white/15 text-slate-800 dark:text-neutral-100 shadow-xs'
                        : 'bg-slate-100/60 dark:bg-white/[0.02] border-transparent text-slate-400 dark:text-neutral-500'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-[2px] ${s.color} ${active ? 'opacity-100' : 'opacity-35'}`}
                      aria-hidden="true"
                    />
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
            <div className="h-52 flex items-end gap-4 sm:gap-6 pt-6 border-b border-slate-200 dark:border-white/10 pb-2">
              {STACKED_MONTHS.map((row) => {
                const total =
                  (enabledSeries.web ? row.web : 0) +
                  (enabledSeries.mobile ? row.mobile : 0) +
                  (enabledSeries.api ? row.api : 0) +
                  (enabledSeries.partner ? row.partner : 0);
                const isHov = hoveredMonth === row.month;
                return (
                  <div
                    key={row.month}
                    onMouseEnter={() => setHoveredMonth(row.month)}
                    onMouseLeave={() => setHoveredMonth(null)}
                    className="flex-1 h-full flex flex-col items-center justify-end relative group"
                  >
                    {isHov && (
                      <div className="absolute -top-6 px-2 py-1 rounded-md bg-slate-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-mono text-[11px] tabular-nums whitespace-nowrap shadow-sm z-10">
                        {row.month} · {total}k req
                      </div>
                    )}
                    <div className="w-full max-w-[44px] h-full flex flex-col justify-end gap-[2px]">
                      {SERIES_CONFIG.slice()
                        .reverse()
                        .map((s) => {
                          if (!enabledSeries[s.key]) return null;
                          const val = row[s.key];
                          const hPct = Math.max(3, (val / maxStackedTotal) * 100);
                          return (
                            <motion.div
                              key={s.key}
                              layout
                              initial={false}
                              animate={{ height: `${hPct}%` }}
                              transition={SPRING_TRANSITION}
                              className={`w-full rounded-[3px] ${s.color} ${
                                isHov ? 'brightness-110' : 'opacity-90'
                              }`}
                            />
                          );
                        })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              {STACKED_MONTHS.map((row) => (
                <div key={row.month} className="flex-1 text-center font-mono text-xs text-slate-500 dark:text-neutral-400">
                  {row.month}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right (5 cols): Smooth Gradient Quota Meters */}
        <div className="lg:col-span-5 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Gradient Resource Meters
            </h3>
            <div className="flex items-center gap-1.5">
              {quotaBoost > 0 && (
                <button
                  type="button"
                  onClick={() => setQuotaBoost(0)}
                  className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-md cursor-pointer"
                  aria-label="Reset quota boost"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setQuotaBoost((q) => Math.min(80, q + 20));
                  onNotify('Capacity expanded', 'Provisioned +20% headroom across resource pools.', 'success');
                }}
                className="studio-btn-secondary inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-800 dark:text-neutral-100 cursor-pointer"
              >
                <Plus className="w-3 h-3" aria-hidden="true" />
                <span>Expand</span>
              </button>
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            {quotaBars.map((q) => {
              const pct = Math.min(100, Math.round((q.used / q.max) * 100));
              return (
                <div key={q.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-800 dark:text-neutral-200">{q.label}</span>
                    <span className="font-mono text-slate-600 dark:text-neutral-400 tabular-nums">
                      {q.used}
                      {q.unit} / {q.max}
                      {q.unit} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${pct}%` }}
                      transition={SPRING_TRANSITION}
                      className={`h-full rounded-full bg-gradient-to-r ${q.barCls}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 05. Colorful Semantic Alerts, Filter Chips & Smooth Expandable Workflow Cards */}
      <div id="colorful-workflows" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Gradient Semantic Banners + Interactive Squad Chips */}
        <div className="lg:col-span-6 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              04. Tinted Banners &amp; Interactive Filter Chips
            </h3>
            {dismissedAlerts.length > 0 && (
              <button
                type="button"
                onClick={() => setDismissedAlerts([])}
                className="text-xs font-medium text-brand-700 dark:text-brand-300 hover:underline cursor-pointer"
              >
                Restore All
              </button>
            )}
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              {semanticAlerts
                .filter((a) => !dismissedAlerts.includes(a.id))
                .map((alert) => {
                  const Icon = alert.Icon;
                  return (
                    <div
                      key={alert.id}
                      className={`rounded-xl border px-3.5 py-2.5 flex items-start justify-between gap-3 ${alert.cls}`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${alert.iconCls}`} aria-hidden="true" />
                        <div className="min-w-0 text-xs">
                          <div className="font-semibold">{alert.title}</div>
                          <div className="opacity-85 mt-0.5">{alert.message}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Dismiss ${alert.title}`}
                        onClick={() => setDismissedAlerts((prev) => [...prev, alert.id])}
                        className="p-1 rounded-md opacity-70 hover:opacity-100 cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-neutral-200">
                  Interactive Squad Scope Filters
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 tabular-nums">
                  {selectedTeams.length} active
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TEAM_FILTERS.map((team) => {
                  const active = selectedTeams.includes(team.id);
                  return (
                    <button
                      key={team.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleTeam(team.id)}
                      className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-white/[0.08] border-slate-300 dark:border-white/25 text-slate-900 dark:text-neutral-50 shadow-xs'
                          : 'bg-slate-50/70 dark:bg-white/[0.02] border-slate-200/70 dark:border-white/10 text-slate-500 dark:text-neutral-400 hover:text-slate-800 dark:hover:text-neutral-200'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md text-[10px] font-mono font-bold flex items-center justify-center ${
                          active ? team.color : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-neutral-400'
                        }`}
                      >
                        {team.initials}
                      </span>
                      <span>{team.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Smooth Expandable Workflow Cards */}
        <div className="lg:col-span-6 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Smooth Accordion Pipeline Cards
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">
              {workflows.filter((w) => w.enabled).length} / {workflows.length} active
            </span>
          </div>

          <div className="p-5 flex-1 space-y-3">
            {workflows.map((wf) => {
              const expanded = expandedWorkflowId === wf.id;
              return (
                <div
                  key={wf.id}
                  className={`rounded-xl border transition-colors ${
                    expanded
                      ? wf.accentBg
                      : 'border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.02]'
                  }`}
                >
                  <div className="p-3.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedWorkflowId(expanded ? null : wf.id)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${wf.iconBg}`}>
                        <Sliders className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-xs sm:text-sm font-bold text-slate-900 dark:text-neutral-100 truncate">
                          {wf.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                          {wf.category} · <span className="font-mono tabular-nums">{wf.latency}</span>
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={wf.enabled}
                        aria-label={`Toggle ${wf.title}`}
                        onClick={() => toggleWorkflowEnabled(wf.id)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                          wf.enabled ? 'bg-brand-600' : 'bg-slate-300 dark:bg-white/20'
                        }`}
                      >
                        <motion.span
                          layout
                          transition={SPRING_TRANSITION}
                          className={`block w-5 h-5 rounded-full bg-white shadow-xs ${
                            wf.enabled ? 'ml-auto' : 'ml-0'
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        aria-label={expanded ? `Collapse ${wf.title}` : `Expand ${wf.title}`}
                        onClick={() => setExpandedWorkflowId(expanded ? null : wf.id)}
                        className="p-1 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-3.5 pb-3.5 pt-2 border-t border-black/5 dark:border-white/10 space-y-2">
                          <div className="space-y-1.5">
                            {wf.steps.map((step, i) => (
                              <div key={step} className="flex items-center gap-2 text-xs text-slate-700 dark:text-neutral-200">
                                <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-neutral-400 w-4">
                                  0{i + 1}
                                </span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                onNotify('Simulation run', `Executed ${wf.title} test run in ${wf.latency}.`, 'success')
                              }
                              className="studio-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold text-slate-800 dark:text-neutral-100 cursor-pointer"
                            >
                              <Play className="w-3 h-3" aria-hidden="true" />
                              <span>Run Test</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
