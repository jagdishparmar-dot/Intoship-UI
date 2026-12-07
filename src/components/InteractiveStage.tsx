import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Loader2,
  Moon,
  RotateCw,
  Search,
  ShieldCheck,
  Sun,
  TrendingUp,
  XCircle,
} from 'lucide-react';

type ShowcaseWidget = 'button' | 'banner' | 'segmented' | 'metric' | 'input';
type VariantOption = 'primary' | 'secondary' | 'neutral' | 'danger';
type SizeOption = 'sm' | 'md' | 'lg';
type StageScale = 'fit' | '100' | '125';

interface InteractiveStageProps {
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function InteractiveStage({ onNotify }: InteractiveStageProps) {
  const [widget, setWidget] = useState<ShowcaseWidget>('button');
  const [variant, setVariant] = useState<VariantOption>('primary');
  const [size, setSize] = useState<SizeOption>('md');
  const [labelText, setLabelText] = useState('Dispatch Manifest');
  const [showIcon, setShowIcon] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [darkStage, setDarkStage] = useState(false);
  const [stageScale, setStageScale] = useState<StageScale>('100');
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState<{ component: boolean; state: boolean }>({
    component: true,
    state: true,
  });

  // Internal state for interactive segmented preview
  const [previewSeg, setPreviewSeg] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [previewInput, setPreviewInput] = useState('SKU-4092-BLK-M');

  const handleReset = () => {
    setWidget('button');
    setVariant('primary');
    setSize('md');
    setLabelText('Dispatch Manifest');
    setShowIcon(true);
    setIsLoading(false);
    setIsDisabled(false);
    setDarkStage(false);
    setStageScale('100');
    onNotify('Inspector reset', 'Restored default LabelPress Studio configuration.', 'info');
  };

  const getGeneratedSnippet = (): string => {
    if (widget === 'button') {
      const cls =
        variant === 'primary'
          ? 'studio-btn-primary text-white'
          : variant === 'secondary'
            ? 'studio-btn-secondary text-slate-800'
            : variant === 'neutral'
              ? 'bg-slate-900 hover:bg-slate-800 text-white'
              : 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100';
      const pad =
        size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-5 py-2.5 text-sm' : 'px-4 py-2 text-sm';
      return `<button type="button"${isDisabled ? ' disabled' : ''} className="${cls} inline-flex items-center gap-2 ${pad} font-semibold rounded-lg">\n  ${labelText || 'Action'}\n</button>`;
    }
    if (widget === 'banner') {
      return `<div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-start gap-3">\n  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />\n  <div className="text-sm text-slate-700">${labelText || 'Operation completed'}</div>\n</div>`;
    }
    if (widget === 'segmented') {
      return `<div className="studio-track inline-flex items-center gap-1 p-1 rounded-xl">\n  <button className="studio-thumb px-3 py-1.5 text-xs font-medium rounded-lg text-slate-900">Active</button>\n  <button className="px-3 py-1.5 text-xs font-medium rounded-lg text-slate-600">Option</button>\n</div>`;
    }
    if (widget === 'metric') {
      return `<div className="studio-card rounded-2xl p-5">\n  <div className="text-xs font-medium text-slate-500">Fulfillment SLA</div>\n  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">99.4%</div>\n</div>`;
    }
    return `<input type="text" className="w-full h-9 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600" />`;
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(getGeneratedSnippet()).catch(() => {});
    setCopiedSnippet(true);
    onNotify('Snippet copied', 'Copied TSX component markup to clipboard.', 'success');
    setTimeout(() => setCopiedSnippet(false), 1800);
  };

  const scaleClass =
    stageScale === 'fit' ? 'scale-95' : stageScale === '125' ? 'scale-110' : 'scale-100';

  const widgetTitleMap: Record<ShowcaseWidget, string> = {
    button: 'Studio Action Button',
    banner: 'Semantic Status Banner',
    segmented: 'Recessed Segmented Track',
    metric: 'Enterprise KPI Plinth',
    input: 'Validated Field Input',
  };

  return (
    <section id="section-interactive-stage" aria-label="Interactive Component Studio" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Configurator Sidebar (lg:col-span-4) */}
      <aside className="lg:col-span-4 flex flex-col">
        <div className="studio-card rounded-2xl flex flex-col flex-1 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">Component Inspector</h2>
              <p className="text-xs text-slate-500 dark:text-neutral-400">Configure variant, scale, and state</p>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">Live TSX</span>
          </div>

          <div className="flex-1 divide-y divide-slate-200/80 dark:divide-white/10 overflow-y-auto">
            {/* Section 1: Component & Variant */}
            <div>
              <button
                type="button"
                onClick={() => setAccordionOpen((p) => ({ ...p, component: !p.component }))}
                className="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-slate-50/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">01. Primitive & Variant</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 dark:text-neutral-400 transition-transform duration-150 ${
                    accordionOpen.component ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {accordionOpen.component && (
                <div className="px-5 pb-4 space-y-3.5">
                  <div>
                    <label htmlFor="inspector-widget" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                      Target Component
                    </label>
                    <select
                      id="inspector-widget"
                      value={widget}
                      onChange={(e) => setWidget(e.target.value as ShowcaseWidget)}
                      className="w-full h-9 px-3 text-sm bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600"
                    >
                      <option value="button">Action Button</option>
                      <option value="banner">Status Banner</option>
                      <option value="segmented">Segmented Switch</option>
                      <option value="metric">KPI Metric Card</option>
                      <option value="input">Validated Input</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">Visual Tone</span>
                    <div className="studio-track grid grid-cols-4 gap-1 p-1 rounded-xl">
                      {(['primary', 'secondary', 'neutral', 'danger'] as VariantOption[]).map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setVariant(v)}
                          className={`py-1.5 px-2 text-xs font-medium rounded-lg capitalize whitespace-nowrap truncate transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                            variant === v
                              ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                              : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">Control Size</span>
                    <div className="studio-track grid grid-cols-3 gap-1 p-1 rounded-xl">
                      {([
                        { id: 'sm', label: 'Compact' },
                        { id: 'md', label: 'Default' },
                        { id: 'lg', label: 'Large' },
                      ] as { id: SizeOption; label: string }[]).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSize(s.id)}
                          className={`py-1.5 px-2 text-xs font-medium rounded-lg whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                            size === s.id
                              ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                              : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Section 2: Label & Interactive State */}
            <div>
              <button
                type="button"
                onClick={() => setAccordionOpen((p) => ({ ...p, state: !p.state }))}
                className="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-slate-50/80 dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <span className="text-xs font-semibold text-slate-800 dark:text-neutral-200">02. Content & Runtime State</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 dark:text-neutral-400 transition-transform duration-150 ${
                    accordionOpen.state ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {accordionOpen.state && (
                <div className="px-5 pb-4 space-y-3.5">
                  <div>
                    <label htmlFor="custom-display-label" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                      Primary Label Text
                    </label>
                    <input
                      id="custom-display-label"
                      type="text"
                      value={labelText}
                      onChange={(e) => setLabelText(e.target.value)}
                      placeholder="Enter label text"
                      className="w-full h-9 px-3 text-sm bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-900 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <label className="flex items-center justify-between cursor-pointer select-none">
                      <span className="text-xs font-medium text-slate-700 dark:text-neutral-300">Leading Icon Affordance</span>
                      <span className="relative inline-flex items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={showIcon}
                          onChange={(e) => setShowIcon(e.target.checked)}
                        />
                        <span className="w-9 h-5 bg-slate-300 dark:bg-white/20 rounded-full peer-checked:bg-brand-600 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2" />
                        <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform peer-checked:translate-x-4" />
                      </span>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer select-none">
                      <span className="text-xs font-medium text-slate-700 dark:text-neutral-300">Simulate Loading State</span>
                      <span className="relative inline-flex items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={isLoading}
                          onChange={(e) => setIsLoading(e.target.checked)}
                        />
                        <span className="w-9 h-5 bg-slate-300 dark:bg-white/20 rounded-full peer-checked:bg-brand-600 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2" />
                        <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform peer-checked:translate-x-4" />
                      </span>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer select-none">
                      <span className="text-xs font-medium text-slate-700 dark:text-neutral-300">Disabled Interaction</span>
                      <span className="relative inline-flex items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={isDisabled}
                          onChange={(e) => setIsDisabled(e.target.checked)}
                        />
                        <span className="w-9 h-5 bg-slate-300 dark:bg-white/20 rounded-full peer-checked:bg-brand-600 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2" />
                        <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform peer-checked:translate-x-4" />
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card Footer Strip */}
          <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-neutral-300">Inspector Preset</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
              >
                <RotateCw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyCode}
                className="studio-btn-secondary inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-lg whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSnippet ? 'Copied TSX' : 'Copy TSX'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setWidget('banner');
                  setVariant('danger');
                  setLabelText('Barcode verification failed on Dock D-07');
                }}
                className="studio-btn-secondary inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-800 dark:text-neutral-100 rounded-lg whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-brand-500" />
                <span>Load Alert</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Blueprint Preview Stage (lg:col-span-8) */}
      <div className="lg:col-span-8 flex flex-col">
        <section className="studio-card rounded-2xl flex flex-col flex-1 overflow-hidden">
          {/* Stage Top Bar */}
          <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-neutral-400 min-w-0">
              <span className="font-semibold text-slate-900 dark:text-neutral-100 whitespace-nowrap">{widgetTitleMap[widget]}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-white/20">·</span>
              <span className="font-mono tabular-nums capitalize whitespace-nowrap">{variant}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-white/20 hidden sm:inline">·</span>
              <span className="font-mono tabular-nums whitespace-nowrap hidden sm:inline">
                {size === 'sm' ? '32px' : size === 'lg' ? '44px' : '38px'} height
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="studio-track flex items-center gap-0.5 p-0.5 rounded-lg">
                {(['fit', '100', '125'] as StageScale[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setStageScale(sc)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      stageScale === sc
                        ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                        : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                    }`}
                  >
                    {sc === 'fit' ? 'Fit' : `${sc}%`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setDarkStage((d) => !d)}
                className="studio-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                {darkStage ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkStage ? 'Light Stage' : 'Dark Stage'}</span>
              </button>
            </div>
          </div>

          {/* Center Blueprint Stage */}
          <div
            className={`relative min-h-[340px] flex-1 flex flex-col items-center justify-center p-8 overflow-auto transition-colors duration-200 ${
              darkStage ? 'stage-grid-dark' : 'stage-grid-light'
            }`}
          >
            <div className={`flex flex-col items-center gap-4 transition-transform duration-200 ${scaleClass}`}>
              <div
                className={`text-xs font-mono tabular-nums flex items-center gap-2 ${
                  darkStage ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span>{widgetTitleMap[widget]}</span>
                <span aria-hidden="true">·</span>
                <span>{darkStage ? 'Dark Plinth' : 'Light Plinth'}</span>
              </div>

              <div
                className={`relative rounded-xl bg-white p-6 sm:p-8 min-w-[280px] sm:min-w-[380px] max-w-lg flex items-center justify-center ${
                  darkStage ? 'studio-label-plinth-dark' : 'studio-label-plinth-light'
                }`}
              >
                {widget === 'button' && (
                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() =>
                      onNotify('Button triggered', `Clicked "${labelText || 'Action'}" (${variant}).`, 'success')
                    }
                    className={`inline-flex items-center justify-center gap-2 font-semibold rounded-lg whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 ${
                      size === 'sm'
                        ? 'px-3 py-1.5 text-xs'
                        : size === 'lg'
                          ? 'px-5 py-2.5 text-sm'
                          : 'px-4 py-2 text-sm'
                    } ${
                      variant === 'primary'
                        ? 'studio-btn-primary text-white'
                        : variant === 'secondary'
                          ? 'studio-btn-secondary text-slate-800'
                          : variant === 'neutral'
                            ? 'bg-slate-900 hover:bg-slate-800 text-white transition-colors'
                            : 'border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors'
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : showIcon ? (
                      <Download className="w-4 h-4" aria-hidden="true" />
                    ) : null}
                    <span>{isLoading ? 'Processing...' : labelText || 'Dispatch Manifest'}</span>
                  </button>
                )}

                {widget === 'banner' && (
                  <div
                    className={`w-full rounded-xl border px-4 py-3 flex items-start gap-3 ${
                      variant === 'primary'
                        ? 'border-brand-200 bg-brand-50 text-slate-900'
                        : variant === 'danger'
                          ? 'border-red-200 bg-red-50 text-red-900'
                          : variant === 'neutral'
                            ? 'border-slate-200 bg-slate-50 text-slate-900'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    }`}
                  >
                    {showIcon && (
                      <span className="mt-0.5 shrink-0">
                        {variant === 'danger' ? (
                          <XCircle className="w-4 h-4 text-red-700" />
                        ) : variant === 'primary' ? (
                          <AlertTriangle className="w-4 h-4 text-brand-600" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        )}
                      </span>
                    )}
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs font-semibold">
                        {variant === 'danger'
                          ? 'Validation Exception'
                          : variant === 'primary'
                            ? 'Priority Queue Notice'
                            : 'Verification Complete'}
                      </p>
                      <p className="text-xs opacity-85">
                        {labelText || 'All 240 pallet labels matched thermal 300 DPI checksum.'}
                      </p>
                    </div>
                  </div>
                )}

                {widget === 'segmented' && (
                  <div className="studio-track inline-flex items-center gap-1 p-1 rounded-xl">
                    {(['daily', 'weekly', 'monthly'] as const).map((period) => (
                      <button
                        key={period}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => setPreviewSeg(period)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-lg capitalize transition-all duration-150 cursor-pointer disabled:opacity-40 ${
                          previewSeg === period
                            ? 'studio-thumb text-slate-900'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                )}

                {widget === 'metric' && (
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-slate-500">
                        {labelText || 'Fulfillment SLA'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 tabular-nums">
                        <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                        +1.8%
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                        99.4%
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        1,428 / 1,436 units
                      </span>
                    </div>
                  </div>
                )}

                {widget === 'input' && (
                  <div className="w-full space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      {labelText || 'Consignment SKU'}
                    </label>
                    <div className="relative">
                      {showIcon && (
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      )}
                      <input
                        type="text"
                        disabled={isDisabled}
                        value={previewInput}
                        onChange={(e) => setPreviewInput(e.target.value)}
                        className={`w-full h-9 ${showIcon ? 'pl-9' : 'pl-3'} pr-3 text-sm font-mono bg-white border rounded-lg focus:outline-none focus:ring-2 disabled:bg-slate-50 disabled:text-slate-400 ${
                          variant === 'danger'
                            ? 'border-red-300 focus:ring-red-600'
                            : 'border-slate-300 focus:ring-brand-600'
                        }`}
                      />
                    </div>
                    <div
                      className={`flex items-center gap-1.5 text-xs ${
                        variant === 'danger' ? 'text-red-700' : 'text-emerald-700'
                      }`}
                    >
                      {variant === 'danger' ? (
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>
                        {variant === 'danger'
                          ? 'Checksum mismatch on suffix'
                          : 'Valid Code 128 payload'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stage Footer Code Strip */}
          <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-xs text-slate-600 dark:text-neutral-300 truncate max-w-full sm:max-w-[540px]">
              {getGeneratedSnippet().replace(/\n\s*/g, ' ')}
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="studio-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSnippet ? 'Copied' : 'Copy JSX'}</span>
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
