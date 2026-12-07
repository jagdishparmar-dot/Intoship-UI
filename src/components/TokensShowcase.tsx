import { Check, Copy } from 'lucide-react';
import {
  COLOR_THEMES,
  NEUTRAL_COLORS,
  SEMANTIC_COLORS,
  getBrandColorsForTheme,
  getColorThemePreset,
  type ColorThemeId,
  type ColorToken,
} from '../data/showcaseData';

interface TokensShowcaseProps {
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function TokensShowcase({ colorTheme, onSelectColorTheme, onNotify }: TokensShowcaseProps) {
  const activePreset = getColorThemePreset(colorTheme);
  const brandColors = getBrandColorsForTheme(colorTheme);

  const copyHex = (swatch: ColorToken) => {
    navigator.clipboard?.writeText(swatch.hex).catch(() => {});
    onNotify('Color copied', `${swatch.name} (${swatch.hex}) copied to clipboard.`, 'info');
  };

  const renderSwatchGrid = (title: string, subtitle: string, swatches: ColorToken[]) => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">{title}</h3>
        <span className="text-xs text-slate-500 dark:text-neutral-400">{subtitle}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {swatches.map((swatch) => (
          <button
            key={swatch.name}
            type="button"
            onClick={() => copyHex(swatch)}
            className="group flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] hover:border-slate-300 dark:hover:border-white/25 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <span
              className="w-10 h-10 rounded-lg border border-black/10 dark:border-white/15 shrink-0 flex items-center justify-center transition-colors duration-150"
              style={{ backgroundColor: swatch.hex }}
            >
              <Copy
                className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${
                  swatch.textDark ? 'text-slate-900' : 'text-white'
                }`}
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100 truncate">{swatch.name}</span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400 tabular-nums shrink-0">
                  {swatch.hex}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate mt-0.5">{swatch.role}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="section-tokens" aria-label="Color Palette and Typography Tokens" className="scroll-mt-20 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            04. Typography, Palette & Surface Tokens
          </h2>
          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Switch accent themes or click any swatch to copy its exact hex value from the IntoShip Studio design system.
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono">2+1 Font Architecture</span>
      </div>

      {/* Typography Specimen Card */}
      <div className="studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Typography Scale & Tabular Discipline</span>
          <span className="font-mono text-xs text-slate-500 dark:text-neutral-400">
            Plus Jakarta Sans · DM Sans · JetBrains Mono
          </span>
        </div>

        <div className="divide-y divide-slate-200/80 dark:divide-white/10">
          <div className="p-5 sm:px-6 flex flex-col md:flex-row md:items-baseline justify-between gap-3">
            <div className="text-xs font-mono text-slate-500 dark:text-neutral-400 w-44 shrink-0">
              Display · Plus Jakarta Sans
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 flex-1">
              Precision Logistics &amp; Enterprise Tooling
            </div>
            <div className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums shrink-0">
              30px / 700 / -0.025em
            </div>
          </div>

          <div className="p-5 sm:px-6 flex flex-col md:flex-row md:items-baseline justify-between gap-3">
            <div className="text-xs font-mono text-slate-500 dark:text-neutral-400 w-44 shrink-0">
              Heading · Plus Jakarta Sans
            </div>
            <div className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 flex-1">
              Automated Batch Consignment Verification
            </div>
            <div className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums shrink-0">
              20px / 700 / -0.015em
            </div>
          </div>

          <div className="p-5 sm:px-6 flex flex-col md:flex-row md:items-baseline justify-between gap-3">
            <div className="text-xs font-mono text-slate-500 dark:text-neutral-400 w-44 shrink-0">
              Body · DM Sans
            </div>
            <div className="font-sans text-sm text-slate-600 dark:text-neutral-300 leading-relaxed flex-1 max-w-2xl">
              Configure 1D and 2D symbologies, high-density tables, and multi-hub operations with crisp contrast and predictable keyboard focus indicators.
            </div>
            <div className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums shrink-0">
              14px / 400 / 1.5
            </div>
          </div>

          <div className="p-5 sm:px-6 flex flex-col md:flex-row md:items-baseline justify-between gap-3">
            <div className="text-xs font-mono text-slate-500 dark:text-neutral-400 w-44 shrink-0">
              Data · JetBrains Mono
            </div>
            <div className="font-mono text-sm text-slate-900 dark:text-neutral-100 tabular-nums flex-1">
              SKU-4092-BLK-M · 50.8 × 25.4 mm · 600×300 px @ 300 DPI · $14,280.50
            </div>
            <div className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums shrink-0">
              14px / tabular-nums
            </div>
          </div>
        </div>
      </div>

      {/* Color Swatch Grid */}
      <div className="studio-card rounded-2xl p-5 sm:p-6 space-y-6">
        {/* Accent Theme Selector */}
        <div className="pb-5 border-b border-slate-200/80 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Active Color Theme</h3>
            <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
              Updates all CSS brand variables, focus rings, charts, and shadcn primitives instantaneously.
            </p>
          </div>
          <div role="radiogroup" aria-label="Select accent color theme" className="flex flex-wrap items-center gap-2">
            {COLOR_THEMES.map((preset) => {
              const selected = preset.id === colorTheme;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelectColorTheme(preset.id)}
                  className={`inline-flex items-center gap-2 h-8 px-2.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                    selected
                      ? 'border-brand-600 dark:border-brand-400 bg-brand-50 dark:bg-brand-500/15 text-slate-900 dark:text-neutral-50 font-semibold'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-700 dark:text-neutral-300 hover:border-slate-300 dark:hover:border-white/25'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-[3px] border border-black/15 dark:border-white/20 shrink-0"
                    style={{ backgroundColor: preset.swatchHex }}
                  />
                  <span>{preset.name}</span>
                  {selected && <Check className="w-3 h-3 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {renderSwatchGrid(
          `Brand ${activePreset.name} Ramp`,
          'Primary actions, focus rings, active navigation indicators',
          brandColors
        )}
        <div className="pt-5 border-t border-slate-200/80 dark:border-white/10">
          {renderSwatchGrid(
            'Cool Slate Surface & Ink Scale',
            '60% neutral canvas, 30% structural surfaces & hairlines',
            NEUTRAL_COLORS
          )}
        </div>
        <div className="pt-5 border-t border-slate-200/80 dark:border-white/10">
          {renderSwatchGrid(
            'Semantic Status Palette',
            'Always paired with explicit status text & icon',
            SEMANTIC_COLORS
          )}
        </div>
      </div>
    </section>
  );
}
