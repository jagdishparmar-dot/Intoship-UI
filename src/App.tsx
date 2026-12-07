import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { TopNav, type ThemeMode } from './components/TopNav';
import { InteractiveStage } from './components/InteractiveStage';
import { ControlsShowcase } from './components/ControlsShowcase';
import { DataGridShowcase } from './components/DataGridShowcase';
import { NavigationAndFeedback } from './components/NavigationAndFeedback';
import { ShadcnShowcase } from './components/ShadcnShowcase';
import { EcommerceAdminShowcase } from './components/EcommerceAdminShowcase';
import { ColorfulShowcase } from './components/ColorfulShowcase';
import { TokensShowcase } from './components/TokensShowcase';
import { CommandPalette } from './components/CommandPalette';
import {
  ExportTokensModal,
  RecordDetailDrawer,
  SampleModalDialog,
  ToastStack,
  type ToastItem,
} from './components/Overlays';
import {
  COLOR_THEMES,
  getColorThemePreset,
  type ColorThemeId,
  type NavSection,
  type ShipmentRecord,
} from './data/showcaseData';

const THEME_STORAGE_KEY = 'intoship-ui-theme';
const COLOR_THEME_STORAGE_KEY = 'intoship-ui-color-theme';

const CATEGORY_TABS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'All Components' },
  { id: 'controls', label: 'Inputs & Forms' },
  { id: 'data', label: 'Data & Charts' },
  { id: 'navigation', label: 'Navigation & Overlays' },
  { id: 'shadcn', label: 'shadcn/ui' },
  { id: 'ecommerce', label: 'E-Commerce Admin' },
  { id: 'colorful', label: 'Colorful UI' },
  { id: 'tokens', label: 'Design Tokens' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return 'light';
  });
  const [colorTheme, setColorTheme] = useState<ColorThemeId>(() => {
    try {
      const saved = localStorage.getItem(COLOR_THEME_STORAGE_KEY) as ColorThemeId | null;
      if (saved && COLOR_THEMES.some((t) => t.id === saved)) return saved;
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return 'vermilion';
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [sampleDialogOpen, setSampleDialogOpen] = useState(false);
  const [inspectedRecord, setInspectedRecord] = useState<ShipmentRecord | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const pendingAnchorRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (colorTheme === 'vermilion') {
      root.removeAttribute('data-color-theme');
    } else {
      root.setAttribute('data-color-theme', colorTheme);
    }
    try {
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, colorTheme);
    } catch {
      // Ignore storage errors
    }
  }, [colorTheme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleNotify = useCallback(
    (title: string, detail: string, tone: ToastItem['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, detail, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scrollToTarget = useCallback((elementId?: string) => {
    if (!elementId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePaletteNavigate = useCallback(
    (targetSection: NavSection, elementId?: string) => {
      // Keep Overview context when jumping to a sub-section already visible in Overview;
      // otherwise switch directly to the chosen category view.
      const effectiveSection =
        elementId &&
        activeSection === 'overview' &&
        targetSection !== 'shadcn' &&
        targetSection !== 'ecommerce' &&
        targetSection !== 'colorful'
          ? 'overview'
          : targetSection;

      if (effectiveSection !== activeSection) {
        pendingAnchorRef.current = elementId ?? '';
        setActiveSection(effectiveSection);
      } else {
        requestAnimationFrame(() => scrollToTarget(elementId));
      }
    },
    [activeSection, scrollToTarget]
  );

  useEffect(() => {
    const anchor = pendingAnchorRef.current;
    pendingAnchorRef.current = null;
    if (anchor !== null) {
      const raf = requestAnimationFrame(() => scrollToTarget(anchor || undefined));
      return () => cancelAnimationFrame(raf);
    }
  }, [activeSection, scrollToTarget]);

  const handleSelectColorTheme = useCallback(
    (nextTheme: ColorThemeId) => {
      setColorTheme(nextTheme);
      const preset = getColorThemePreset(nextTheme);
      handleNotify('Color theme applied', `Switched accent system to ${preset.name} (${preset.swatchHex}).`, 'info');
    },
    [handleNotify]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 dark:bg-background bg-[radial-gradient(ellipse_at_top,rgba(var(--brand-500-rgb),0.045),transparent_52%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(var(--brand-500-rgb),0.09),transparent_52%)] transition-colors duration-150">
      <TopNav
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenExportModal={() => setExportModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        colorTheme={colorTheme}
        onSelectColorTheme={handleSelectColorTheme}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Hero / Workspace Intro + Quick Category Track */}
        <section className="flex flex-col gap-4 pb-1">
          <div className="space-y-1 max-w-3xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-neutral-50 text-balance">
              Enterprise Component System
            </h1>
            <p className="text-sm text-slate-600 dark:text-neutral-400">
              Interactive dashboard showcasing core web and enterprise UI primitives crafted in the LabelPress Studio typography, palette, and tactile surface language.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 max-w-full">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command palette (Ctrl+K)"
              className="studio-btn-secondary inline-flex items-center gap-2 h-9 px-3 rounded-xl text-xs font-medium text-slate-700 dark:text-neutral-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950"
            >
              <Search className="w-3.5 h-3.5 text-slate-500 dark:text-neutral-400" aria-hidden="true" />
              <span>Quick jump</span>
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/10 font-mono text-[10px] text-slate-500 dark:text-neutral-300">
                Ctrl+K
              </kbd>
            </button>

            <div
              role="tablist"
              aria-label="Component category filter"
              className="studio-track flex items-center gap-1 p-1 rounded-xl overflow-x-auto max-w-full shrink-0"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSection(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      active
                        ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                        : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Component Studio (Always featured in Overview) */}
        {activeSection === 'overview' && <InteractiveStage onNotify={handleNotify} />}

        {(activeSection === 'overview' || activeSection === 'controls') && (
          <ControlsShowcase onNotify={handleNotify} />
        )}

        {(activeSection === 'overview' || activeSection === 'data') && (
          <DataGridShowcase
            onInspectRecord={setInspectedRecord}
            onNotify={handleNotify}
          />
        )}

        {(activeSection === 'overview' || activeSection === 'navigation') && (
          <NavigationAndFeedback
            onOpenModal={() => setSampleDialogOpen(true)}
            onOpenDrawer={setInspectedRecord}
            onNotify={handleNotify}
          />
        )}

        {activeSection === 'shadcn' && (
          <ShadcnShowcase colorTheme={colorTheme} onNotify={handleNotify} />
        )}

        {activeSection === 'ecommerce' && (
          <EcommerceAdminShowcase colorTheme={colorTheme} onNotify={handleNotify} />
        )}

        {activeSection === 'colorful' && (
          <ColorfulShowcase colorTheme={colorTheme} onNotify={handleNotify} />
        )}

        {(activeSection === 'overview' || activeSection === 'tokens') && (
          <TokensShowcase
            colorTheme={colorTheme}
            onSelectColorTheme={handleSelectColorTheme}
            onNotify={handleNotify}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-card/80 mt-8 transition-colors duration-150">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-slate-900 dark:text-neutral-100">IntoShip UI</span>
            <span aria-hidden="true">·</span>
            <span>Enterprise Component Showcase</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('tokens')}
              className="hover:text-slate-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              Color &amp; Type Tokens
            </button>
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="hover:text-slate-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              Export CSS Variables
            </button>
          </div>
        </div>
      </footer>

      {/* Live Overlays & Toasts */}
      <ExportTokensModal
        open={exportModalOpen}
        colorTheme={colorTheme}
        onClose={() => setExportModalOpen(false)}
        onNotify={handleNotify}
      />

      <SampleModalDialog
        open={sampleDialogOpen}
        onClose={() => setSampleDialogOpen(false)}
        onConfirm={(batchName) =>
          handleNotify('Batch queued', `Dispatched ${batchName} to thermal spooler.`, 'success')
        }
      />

      <RecordDetailDrawer
        record={inspectedRecord}
        onClose={() => setInspectedRecord(null)}
        onNotify={handleNotify}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        activeSection={activeSection}
        colorTheme={colorTheme}
        onSelectColorTheme={handleSelectColorTheme}
        onNavigate={handlePaletteNavigate}
        onOpenExportModal={() => setExportModalOpen(true)}
        onOpenSampleDialog={() => setSampleDialogOpen(true)}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
