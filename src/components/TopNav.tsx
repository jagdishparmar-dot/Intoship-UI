import { Check, ChevronDown, Download, Moon, Sun } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  COLOR_THEMES,
  getColorThemePreset,
  type ColorThemeId,
  type NavSection,
} from '../data/showcaseData';

export type ThemeMode = 'light' | 'dark';

interface TopNavProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenExportModal: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'controls', label: 'Controls' },
  { id: 'data', label: 'Data Grid' },
  { id: 'navigation', label: 'Overlays' },
  { id: 'shadcn', label: 'shadcn/ui' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'colorful', label: 'Colorful UI' },
  { id: 'tokens', label: 'Tokens' },
];

export function TopNav({
  activeSection,
  onSelectSection,
  onOpenExportModal,
  theme,
  onToggleTheme,
  colorTheme,
  onSelectColorTheme,
}: TopNavProps) {
  const isDark = theme === 'dark';
  const activePreset = getColorThemePreset(colorTheme);

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-md border-b border-slate-200/90 dark:border-white/10 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.4)] transition-colors duration-150">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-element brand mark */}
        <button
          type="button"
          onClick={() => onSelectSection('overview')}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950 rounded-lg py-0.5 pr-1"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-[9px] bg-gradient-to-b from-slate-800 to-slate-950 border border-slate-700/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_-1px_rgba(15,23,42,0.28)] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:-translate-y-[0.5px]"
          >
            <span className="flex items-center gap-[2px] h-4">
              <span className="w-[2.5px] h-4 bg-white rounded-[0.5px]" />
              <span className="w-[1.5px] h-4 bg-white/90 rounded-[0.5px]" />
              <span className="w-[3px] h-4 bg-white rounded-[0.5px]" />
              <span className="w-[1.5px] h-4 bg-white/90 rounded-[0.5px]" />
              <span className="w-[2.5px] h-4 bg-brand-500 rounded-[0.5px] transition-colors duration-150" />
            </span>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            IntoShip UI
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Component category navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded ${
                  isActive
                    ? 'text-slate-900 dark:text-neutral-50'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[15px] h-0.5 bg-brand-600 dark:bg-brand-500 transition-colors duration-150" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Color Theme + Light/Dark Switcher + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  aria-label={`Color theme: ${activePreset.name}. Change color theme`}
                  title={`Color theme: ${activePreset.name}`}
                  className="studio-btn-secondary inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950"
                >
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-[3px] border border-black/15 dark:border-white/25 shrink-0 transition-colors duration-150"
                    style={{ backgroundColor: activePreset.swatchHex }}
                  />
                  <span className="hidden lg:inline">{activePreset.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 shrink-0" aria-hidden="true" />
                </button>
              }
            />
            <DropdownMenuContent align="end" className="w-60 p-1.5">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Color Theme</DropdownMenuLabel>
                {COLOR_THEMES.map((preset) => {
                  const selected = preset.id === colorTheme;
                  return (
                    <DropdownMenuItem
                      key={preset.id}
                      onClick={() => onSelectColorTheme(preset.id)}
                      className={`py-2 px-2.5 justify-between gap-2.5 ${
                        selected ? 'bg-slate-100/90 dark:bg-white/[0.08] text-slate-900 dark:text-white' : ''
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-3.5 h-3.5 rounded-[4px] border border-black/15 dark:border-white/20 shrink-0"
                          style={{ backgroundColor: preset.swatchHex }}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold leading-tight truncate">
                            {preset.name}
                          </span>
                          <span className="block text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                            {preset.subtitle}
                          </span>
                        </span>
                      </span>
                      {selected && (
                        <Check className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />
                      )}
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="studio-btn-secondary inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950"
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenExportModal}
            className="studio-btn-primary inline-flex items-center gap-2 h-9 px-3.5 sm:px-4 text-sm font-semibold text-white rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Export Tokens</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </div>
    </header>
  );
}
