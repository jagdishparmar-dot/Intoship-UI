import { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Info,
  Layers,
  MoreHorizontal,
  PanelRightOpen,
  SquareStack,
  X,
  XCircle,
} from 'lucide-react';
import { SHIPMENT_RECORDS, type ShipmentRecord } from '../data/showcaseData';

interface NavigationAndFeedbackProps {
  onOpenModal: () => void;
  onOpenDrawer: (record: ShipmentRecord) => void;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const WIZARD_STEPS = [
  { id: 1, title: 'Upload Manifest', detail: 'CSV, TSV, or sequential SKU series' },
  { id: 2, title: 'Set Physical Size', detail: 'Inches, mm, or cm at 300 DPI' },
  { id: 3, title: 'Verify Checksums', detail: 'GS1-128 & quiet-zone audit' },
  { id: 4, title: 'Export Thermal PDF', detail: 'Multi-up sheet or 4×6 roll' },
];

export function NavigationAndFeedback({
  onOpenModal,
  onOpenDrawer,
  onNotify,
}: NavigationAndFeedbackProps) {
  const [activeUnderlineTab, setActiveUnderlineTab] = useState<'schema' | 'audit' | 'webhooks'>('schema');
  const [wizardStep, setWizardStep] = useState(2);
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  const visibleAlerts = [
    {
      id: 'info',
      tone: 'border-slate-200 dark:border-white/15 bg-slate-50/80 dark:bg-white/[0.04] text-slate-800 dark:text-neutral-200',
      icon: <Info className="w-4 h-4 text-slate-600 dark:text-neutral-300 shrink-0 mt-0.5" />,
      title: 'Thermal Media Profile',
      body: 'Label stock configured to 101.6 × 152.4 mm direct thermal matte.',
    },
    {
      id: 'success',
      tone: 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/75 dark:bg-emerald-500/10 text-emerald-950 dark:text-emerald-200',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />,
      title: 'Batch Verification Passed',
      body: 'All 1,428 consignment barcodes passed ISO/IEC 15416 Grade A scan checks.',
    },
    {
      id: 'warning',
      tone: 'border-amber-200 dark:border-amber-500/30 bg-amber-50/75 dark:bg-amber-500/10 text-amber-950 dark:text-amber-200',
      icon: <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />,
      title: 'Quarantine Hold Active',
      body: 'Zone Q-02 requires manual supervisor sign-off prior to carrier handoff.',
    },
    {
      id: 'error',
      tone: 'border-red-200 dark:border-red-500/30 bg-red-50/75 dark:bg-red-500/10 text-red-950 dark:text-red-200',
      icon: <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />,
      title: 'Printhead Calibration Required',
      body: 'Dock D-07 reported 14% contrast drift on Code 128 narrow bars.',
    },
  ].filter((a) => !dismissedAlerts.includes(a.id));

  const accordions = [
    {
      title: '01. Symbology & Quiet Zone Rules',
      body: 'Minimum 10× module width quiet zone enforced automatically around 1D Code 128 and EAN-13 labels to preserve optical scanner reliability across curved cartons.',
    },
    {
      title: '02. Physical DPI Scaling Engine',
      body: 'Dimensions convert deterministically between inches, millimeters, and centimeters using exact pixel density multipliers (203, 300, or 600 DPI).',
    },
    {
      title: '03. Enterprise Role Permissions',
      body: 'Operators can queue and print approved presets, while warehouse supervisors retain override rights for quarantine releases and calibration resets.',
    },
  ];

  return (
    <section id="section-navigation-feedback" aria-label="Navigation, Overlays and Feedback" className="scroll-mt-20 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            03. Navigation, Overlays & Feedback
          </h2>
          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Breadcrumbs, workflow steppers, collapsible panels, hairline alerts, modals, drawers, and toasts.
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono">Hairline Borders · 200ms Transitions</span>
      </div>

      {/* Navigation Patterns Card */}
      <div className="studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb example" className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => onNotify('Breadcrumb', 'Navigated to Operations root.', 'info')}
              className="text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              Operations
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-white/25" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNotify('Breadcrumb', 'Navigated to Munich Cold Hub.', 'info')}
              className="text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              Munich Hub
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-white/25" aria-hidden="true" />
            <span className="font-semibold text-slate-900 dark:text-neutral-100">Manifest #INS-8841</span>
          </nav>

          {/* Underline Tabs */}
          <div className="flex items-center gap-5 border-b border-transparent">
            {(
              [
                { id: 'schema', label: 'Schema' },
                { id: 'audit', label: 'Audit Trail' },
                { id: 'webhooks', label: 'Webhooks' },
              ] as const
            ).map((tab) => {
              const active = activeUnderlineTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveUnderlineTab(tab.id)}
                  className={`relative py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-slate-900 dark:text-neutral-50'
                      : 'text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {tab.label}
                  {active && <span className="absolute left-0 right-0 -bottom-[13px] h-0.5 bg-brand-600 dark:bg-brand-500" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Step Stepper / Wizard */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Multi-Step Workflow Stepper</h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Active tab context: <span className="font-mono text-slate-700 dark:text-neutral-200">{activeUnderlineTab}</span> · Step{' '}
                <span className="font-mono tabular-nums text-slate-700 dark:text-neutral-200">{wizardStep} of 4</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={wizardStep <= 1}
                onClick={() => setWizardStep((s) => Math.max(1, s - 1))}
                className="studio-btn-secondary px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg disabled:opacity-40 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (wizardStep < 4) {
                    setWizardStep((s) => s + 1);
                  } else {
                    setWizardStep(1);
                    onNotify('Workflow finished', 'Batch thermal export workflow completed.', 'success');
                  }
                }}
                className="studio-btn-primary px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg cursor-pointer"
              >
                {wizardStep < 4 ? 'Continue' : 'Finish & Reset'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {WIZARD_STEPS.map((step) => {
              const completed = step.id < wizardStep;
              const current = step.id === wizardStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setWizardStep(step.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    current
                      ? 'border-brand-600 dark:border-brand-500 bg-brand-50/60 dark:bg-brand-500/15'
                      : completed
                        ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-500/10'
                        : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-neutral-400">
                      0{step.id}.
                    </span>
                    {completed ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    ) : current ? (
                      <span className="text-[11px] font-semibold text-brand-700 dark:text-brand-300">Active</span>
                    ) : null}
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100">{step.title}</div>
                  <div className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">{step.detail}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2-Column Split: Accordions + Inline Alerts & Overlay Triggers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Accordions + Popover + Overlays Launcher */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Accordion Panel */}
          <div className="studio-card rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent">
              <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Collapsible Accordion Panels</span>
            </div>
            <div className="divide-y divide-slate-200/80 dark:divide-white/10">
              {accordions.map((acc, idx) => {
                const isOpen = openAccordion === idx;
                return (
                  <div key={acc.title}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 dark:text-neutral-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs leading-relaxed text-slate-600 dark:text-neutral-400">{acc.body}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Overlays & Popover Launcher */}
          <div className="studio-card rounded-2xl p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Overlays, Drawers & Notifications</h3>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Launch live dialogs, record drawers, popovers, and toast stacks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenModal}
                className="studio-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer"
              >
                <SquareStack className="w-3.5 h-3.5" />
                <span>Open Modal</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenDrawer(SHIPMENT_RECORDS[0])}
                className="studio-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-lg cursor-pointer"
              >
                <PanelRightOpen className="w-3.5 h-3.5" />
                <span>Open Drawer</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Batch Dispatched',
                    'Thermal manifest #INS-8841 sent to Munich Hub.',
                    'success'
                  )
                }
                className="studio-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-lg cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Trigger Toast</span>
              </button>

              {/* Working Popover Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setPopoverOpen((p) => !p)}
                  aria-expanded={popoverOpen}
                  className="studio-btn-secondary inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-lg cursor-pointer"
                >
                  <MoreHorizontal className="w-3.5 h-3.5" />
                  <span>Popover</span>
                </button>

                {popoverOpen && (
                  <div className="absolute left-0 bottom-full mb-2 w-56 studio-card rounded-xl p-1.5 z-20">
                    <div className="px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 dark:text-neutral-400">
                      Quick Presets
                    </div>
                    {[
                      { label: 'Thermal 4×6 in (300 DPI)', tone: 'info' as const },
                      { label: 'A4 24-Up Barcode Sheet', tone: 'info' as const },
                      { label: 'Duplicate Active Spec', tone: 'success' as const },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setPopoverOpen(false);
                          onNotify('Preset applied', item.label, item.tone);
                        }}
                        className="w-full text-left px-2.5 py-1.5 text-xs text-slate-700 dark:text-neutral-200 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white rounded-lg flex items-center gap-2 cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Inline Alert Banners */}
        <div className="lg:col-span-7 studio-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Inline Semantic Alert Banners</span>
            {dismissedAlerts.length > 0 ? (
              <button
                type="button"
                onClick={() => setDismissedAlerts([])}
                className="text-xs font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 cursor-pointer"
              >
                Restore dismissed ({dismissedAlerts.length})
              </button>
            ) : (
              <span className="text-xs text-slate-500 dark:text-neutral-400">All-around 1px hairline borders</span>
            )}
          </div>

          <div className="p-5 sm:p-6 space-y-3 flex-1">
            {visibleAlerts.length === 0 ? (
              <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center gap-2">
                <p className="text-xs text-slate-500 dark:text-neutral-400">All sample alert banners dismissed.</p>
                <button
                  type="button"
                  onClick={() => setDismissedAlerts([])}
                  className="studio-btn-secondary px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer"
                >
                  Restore Banners
                </button>
              </div>
            ) : (
              visibleAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-xl border px-4 py-3 flex items-start justify-between gap-3 ${alert.tone}`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {alert.icon}
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-xs font-semibold">{alert.title}</div>
                      <p className="text-xs opacity-85">{alert.body}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Dismiss ${alert.title}`}
                    onClick={() => setDismissedAlerts((prev) => [...prev, alert.id])}
                    className="p-1 rounded-md opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition-opacity shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
