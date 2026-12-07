import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import {
  Component,
  CornerDownLeft,
  Download,
  Layers,
  LayoutGrid,
  Palette,
  PanelLeft,
  PanelTop,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  SquareStack,
  Table2,
  Terminal,
  X,
} from 'lucide-react';
import { COLOR_THEMES, type ColorThemeId, type NavSection } from '../data/showcaseData';

export interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: 'Categories' | 'Showcase Sections' | 'Color Themes' | 'Quick Actions';
  keywords: string[];
  icon: ComponentType<{ className?: string }>;
  shortcut?: string;
  section?: NavSection;
  elementId?: string;
  action?: 'export' | 'dialog';
  colorThemeId?: ColorThemeId;
  swatchHex?: string;
}

const COMMAND_ITEMS: CommandItem[] = [
  // Categories (Views)
  {
    id: 'cat-overview',
    label: 'All Components',
    description: 'Full enterprise showcase and interactive studio inspector',
    group: 'Categories',
    keywords: ['overview', 'all', 'home', 'dashboard', 'gallery'],
    icon: LayoutGrid,
    section: 'overview',
  },
  {
    id: 'cat-controls',
    label: 'Inputs & Forms',
    description: 'Beveled buttons, validated inputs, toggles, comboboxes & sliders',
    group: 'Categories',
    keywords: ['controls', 'inputs', 'forms', 'buttons', 'fields', 'select'],
    icon: SlidersHorizontal,
    section: 'controls',
  },
  {
    id: 'cat-data',
    label: 'Data & Charts',
    description: 'KPI plinths, SVG throughput bar chart & searchable shipment grid',
    group: 'Categories',
    keywords: ['data', 'charts', 'grid', 'table', 'kpi', 'analytics'],
    icon: Table2,
    section: 'data',
  },
  {
    id: 'cat-navigation',
    label: 'Navigation & Overlays',
    description: 'Breadcrumbs, stepper, accordions, alerts, dialogs & drawers',
    group: 'Categories',
    keywords: ['navigation', 'overlays', 'stepper', 'modal', 'drawer', 'toast'],
    icon: PanelTop,
    section: 'navigation',
  },
  {
    id: 'cat-shadcn',
    label: 'shadcn/ui Suite',
    description: '19 restyled Base UI + shadcn primitives using LabelPress tokens',
    group: 'Categories',
    keywords: ['shadcn', 'base ui', 'primitives', 'registry', 'components'],
    icon: Component,
    section: 'shadcn',
  },
  {
    id: 'cat-ecommerce',
    label: 'E-Commerce Admin Dashboard',
    description: 'Revenue trajectory charts, funnel, order heatmap, inventory & orders grid',
    group: 'Categories',
    keywords: ['ecommerce', 'admin', 'store', 'orders', 'revenue', 'analytics', 'funnel'],
    icon: ShoppingBag,
    section: 'ecommerce',
  },
  {
    id: 'cat-colorful',
    label: 'Colorful UI Showcase',
    description: 'Multi-hue gradient actions, spring tabs, Bento tiles, rings & smooth pipelines',
    group: 'Categories',
    keywords: ['colorful', 'gradient', 'motion', 'smooth', 'spring', 'spectrum', 'bento'],
    icon: Sparkles,
    section: 'colorful',
  },
  {
    id: 'cat-tokens',
    label: 'Design Tokens',
    description: 'Brand palette ramp, cool slate neutrals & 2+1 typography scale',
    group: 'Categories',
    keywords: ['tokens', 'colors', 'palette', 'typography', 'fonts', 'css'],
    icon: Palette,
    section: 'tokens',
  },

  // Specific Showcase Sections (Jump directly to DOM anchor)
  {
    id: 'sec-interactive-stage',
    label: 'Interactive Component Studio',
    description: 'Configure variant, scale, disabled state & light/dark inspection plinth',
    group: 'Showcase Sections',
    keywords: ['inspector', 'live', 'preview', 'stage', 'dark', 'barcode', 'plinth'],
    icon: Layers,
    section: 'overview',
    elementId: 'section-interactive-stage',
  },
  {
    id: 'sec-controls',
    label: '01. Controls & Form Primitives',
    description: 'Studio primary/secondary buttons, inputs, switches, checkboxes & sliders',
    group: 'Showcase Sections',
    keywords: ['buttons', 'switch', 'checkbox', 'slider', 'radio', 'textarea', 'combobox'],
    icon: SlidersHorizontal,
    section: 'controls',
    elementId: 'section-controls',
  },
  {
    id: 'sec-data-grid',
    label: '02. KPI Metrics, Charts & Data Grid',
    description: 'Tabular-nums KPI cards, 7D/30D/90D bar chart & filterable table',
    group: 'Showcase Sections',
    keywords: ['metrics', 'sparkline', 'bar chart', 'table', 'sort', 'filter', 'pagination'],
    icon: Table2,
    section: 'data',
    elementId: 'section-data-grid',
  },
  {
    id: 'sec-navigation-feedback',
    label: '03. Navigation, Overlays & Feedback',
    description: 'Multi-step stepper, semantic alerts, modal dialog & consignment drawer',
    group: 'Showcase Sections',
    keywords: ['breadcrumbs', 'stepper', 'accordion', 'alerts', 'toast', 'drawer'],
    icon: PanelTop,
    section: 'navigation',
    elementId: 'section-navigation-feedback',
  },
  {
    id: 'sec-tokens',
    label: '04. Typography, Palette & Surface Tokens',
    description: 'Click-to-copy hex swatches, Plus Jakarta Sans, DM Sans & JetBrains Mono',
    group: 'Showcase Sections',
    keywords: ['hex', 'swatches', 'vermilion', 'slate', 'font', 'scale'],
    icon: Palette,
    section: 'tokens',
    elementId: 'section-tokens',
  },
  {
    id: 'sec-shadcn-overlays',
    label: '01. shadcn Button, DropdownMenu, Dialog & Sheet',
    description: 'Restyled Base UI button variants, menus, modal dialogs & side sheets',
    group: 'Showcase Sections',
    keywords: ['shadcn', 'button', 'dropdown', 'menu', 'dialog', 'sheet'],
    icon: SquareStack,
    section: 'shadcn',
    elementId: 'shadcn-overlays',
  },
  {
    id: 'sec-shadcn-forms',
    label: '02–03. shadcn Input, Select, Switch & Slider',
    description: '36px shadcn form fields, select dropdown, switch, checkbox & DPI slider',
    group: 'Showcase Sections',
    keywords: ['shadcn', 'input', 'select', 'textarea', 'switch', 'checkbox', 'slider'],
    icon: SlidersHorizontal,
    section: 'shadcn',
    elementId: 'shadcn-forms',
  },
  {
    id: 'sec-shadcn-tabs-alerts',
    label: '04–05. shadcn Tabs, Accordion & Alerts',
    description: 'Segmented track vs brand underline tabs, accordion & semantic alerts',
    group: 'Showcase Sections',
    keywords: ['shadcn', 'tabs', 'accordion', 'alerts', 'underline', 'track'],
    icon: Layers,
    section: 'shadcn',
    elementId: 'shadcn-tabs-alerts',
  },
  {
    id: 'sec-shadcn-table',
    label: '06. shadcn Data Table Registry',
    description: 'Installed component inventory with one-click shadcn CLI copy actions',
    group: 'Showcase Sections',
    keywords: ['shadcn', 'table', 'registry', 'cli', 'install'],
    icon: Table2,
    section: 'shadcn',
    elementId: 'shadcn-table',
  },
  {
    id: 'sec-shadcn-sidebar',
    label: '07. shadcn Sidebar Workspace Shell',
    description: 'Collapsible icon-rail sidebar, route filter, nested items & tooltips',
    group: 'Showcase Sections',
    keywords: ['shadcn', 'sidebar', 'rail', 'tooltip', 'collapsible', 'navigation'],
    icon: PanelLeft,
    section: 'shadcn',
    elementId: 'shadcn-sidebar',
  },
  {
    id: 'sec-ecom-charts',
    label: 'E-Commerce · Revenue & Channel Mix Charts',
    description: 'Interactive multi-series area chart, prior-period baseline & channel donut',
    group: 'Showcase Sections',
    keywords: ['ecommerce', 'revenue', 'chart', 'donut', 'channel', 'gmv', 'aov'],
    icon: ShoppingBag,
    section: 'ecommerce',
    elementId: 'ecom-charts',
  },
  {
    id: 'sec-ecom-operations',
    label: 'E-Commerce · Funnel, Heatmap & Replenishment',
    description: 'Checkout conversion funnel, 7x12 hourly heatmap & low-stock reorder queue',
    group: 'Showcase Sections',
    keywords: ['ecommerce', 'funnel', 'heatmap', 'inventory', 'stock', 'sla'],
    icon: Layers,
    section: 'ecommerce',
    elementId: 'ecom-operations',
  },
  {
    id: 'sec-ecom-orders',
    label: 'E-Commerce · Orders Grid & Retention Cohorts',
    description: 'Filterable storefront orders table, bulk fulfillment, drawer & cohort matrix',
    group: 'Showcase Sections',
    keywords: ['ecommerce', 'orders', 'cohort', 'retention', 'table', 'refund', 'ledger'],
    icon: Table2,
    section: 'ecommerce',
    elementId: 'ecom-orders',
  },
  {
    id: 'sec-colorful-actions',
    label: 'Colorful UI · Spring Tabs & Multi-Hue Actions',
    description: 'Smooth layoutId tab switcher and gradient/tinted/frosted action matrix',
    group: 'Showcase Sections',
    keywords: ['colorful', 'buttons', 'tabs', 'spring', 'motion', 'gradient'],
    icon: Sparkles,
    section: 'colorful',
    elementId: 'colorful-actions',
  },
  {
    id: 'sec-colorful-bento',
    label: 'Colorful UI · Spectrum Bento & Plan Switcher',
    description: 'Interactive color-coded Bento tiles and smooth monthly/annual billing cards',
    group: 'Showcase Sections',
    keywords: ['colorful', 'bento', 'pricing', 'billing', 'cards'],
    icon: Layers,
    section: 'colorful',
    elementId: 'colorful-bento',
  },
  {
    id: 'sec-colorful-charts',
    label: 'Colorful UI · Stacked Analytics & Meters',
    description: 'Multi-series stacked spectrum chart and animated gradient resource bars',
    group: 'Showcase Sections',
    keywords: ['colorful', 'stacked', 'chart', 'meters', 'progress', 'workflows'],
    icon: Table2,
    section: 'colorful',
    elementId: 'colorful-charts',
  },

  ...COLOR_THEMES.map(
    (preset): CommandItem => ({
      id: `theme-${preset.id}`,
      label: `Apply ${preset.name} Theme`,
      description: `${preset.subtitle} (${preset.swatchHex})`,
      group: 'Color Themes',
      keywords: ['theme', 'color', 'accent', 'palette', preset.id, preset.name.toLowerCase()],
      icon: Palette,
      colorThemeId: preset.id,
      swatchHex: preset.swatchHex,
    })
  ),

  // Quick Actions
  {
    id: 'act-export-tokens',
    label: 'Export CSS Design Tokens',
    description: 'Open CSS custom properties modal for copy and reuse',
    group: 'Quick Actions',
    keywords: ['export', 'css', 'variables', 'copy', 'tokens'],
    icon: Download,
    action: 'export',
  },
  {
    id: 'act-queue-dialog',
    label: 'Open Queue Batch Dialog',
    description: 'Launch sample thermal batch dispatch modal',
    group: 'Quick Actions',
    keywords: ['modal', 'batch', 'dispatch', 'dialog', 'print'],
    icon: Terminal,
    action: 'dialog',
  },
];

const GROUP_ORDER: CommandItem['group'][] = [
  'Categories',
  'Showcase Sections',
  'Color Themes',
  'Quick Actions',
];

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeSection: NavSection;
  colorTheme: ColorThemeId;
  onSelectColorTheme: (theme: ColorThemeId) => void;
  onNavigate: (section: NavSection, elementId?: string) => void;
  onOpenExportModal: () => void;
  onOpenSampleDialog: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  activeSection,
  colorTheme,
  onSelectColorTheme,
  onNavigate,
  onOpenExportModal,
  onOpenSampleDialog,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_ITEMS;
    const terms = q.split(/\s+/).filter(Boolean);
    return COMMAND_ITEMS.filter((item) => {
      const haystack = `${item.label} ${item.description} ${item.group} ${item.keywords.join(' ')}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }, [query]);

  const groupedItems = useMemo(() => {
    const groups: { name: CommandItem['group']; items: CommandItem[] }[] = [];
    for (const groupName of GROUP_ORDER) {
      const items = filteredItems.filter((item) => item.group === groupName);
      if (items.length > 0) {
        groups.push({ name: groupName, items });
      }
    }
    return groups;
  }, [filteredItems]);

  const flatVisibleItems = useMemo(
    () => groupedItems.flatMap((g) => g.items),
    [groupedItems]
  );

  // Global Ctrl+K / Cmd+K toggle listener
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [open, onOpenChange]);

  // Focus capture, auto-focus input on open, restore focus on close
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setSelectedIndex(0);
      const raf = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    } else if (previousFocusRef.current) {
      const target = previousFocusRef.current;
      previousFocusRef.current = null;
      requestAnimationFrame(() => {
        target?.focus?.();
      });
    }
  }, [open]);

  // Clamp selected index when filtered results change
  useEffect(() => {
    if (selectedIndex >= flatVisibleItems.length) {
      setSelectedIndex(Math.max(0, flatVisibleItems.length - 1));
    }
  }, [flatVisibleItems.length, selectedIndex]);

  // Keep active keyboard selection scrolled into view
  useEffect(() => {
    if (!open) return;
    const activeItem = flatVisibleItems[selectedIndex];
    if (activeItem) {
      optionRefs.current[activeItem.id]?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, selectedIndex, flatVisibleItems]);

  const executeItem = (item: CommandItem) => {
    onOpenChange(false);
    if (item.colorThemeId) {
      onSelectColorTheme(item.colorThemeId);
      return;
    }
    if (item.action === 'export') {
      onOpenExportModal();
      return;
    }
    if (item.action === 'dialog') {
      onOpenSampleDialog();
      return;
    }
    if (item.section) {
      onNavigate(item.section, item.elementId);
    }
  };

  if (!open) return null;

  const activeItem = flatVisibleItems[selectedIndex];

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onOpenChange(false);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (flatVisibleItems.length === 0) return;
      setSelectedIndex((prev) => (prev + 1) % flatVisibleItems.length);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (flatVisibleItems.length === 0) return;
      setSelectedIndex((prev) => (prev - 1 + flatVisibleItems.length) % flatVisibleItems.length);
      return;
    }

    if (event.key === 'Enter') {
      if (activeItem) {
        event.preventDefault();
        executeItem(activeItem);
      }
      return;
    }

    // Trap focus inside dialog
    if (event.key === 'Tab' && dialogRef.current) {
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 pb-4 bg-slate-950/45 dark:bg-black/70 backdrop-blur-[2px]"
      onClick={() => onOpenChange(false)}
    >
      <div
        ref={dialogRef}
        onKeyDown={handleDialogKeyDown}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl studio-card rounded-2xl overflow-hidden"
      >
        {/* Search Header */}
        <div className="px-4 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-400 dark:text-neutral-500 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="command-palette-listbox"
            aria-activedescendant={activeItem ? `cmd-item-${activeItem.id}` : undefined}
            aria-label="Search component showcase sections and actions"
            placeholder="Search sections, shadcn components, tokens, or actions..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 rounded-md hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command palette"
            className="px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/10 font-mono text-[11px] font-medium text-slate-500 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/25 cursor-pointer shrink-0"
          >
            Esc
          </button>
        </div>

        {/* Results Listbox */}
        <div
          id="command-palette-listbox"
          role="listbox"
          aria-label="Matching commands"
          className="max-h-[360px] overflow-y-auto p-2 space-y-2"
        >
          {groupedItems.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-1.5">
              <div className="text-sm font-semibold text-slate-900 dark:text-neutral-100">
                No matching sections found
              </div>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Try searching for <code className="font-mono text-slate-700 dark:text-neutral-200">sidebar</code>,{' '}
                <code className="font-mono text-slate-700 dark:text-neutral-200">table</code>,{' '}
                <code className="font-mono text-slate-700 dark:text-neutral-200">tokens</code>, or{' '}
                <code className="font-mono text-slate-700 dark:text-neutral-200">dialog</code>.
              </p>
            </div>
          ) : (
            groupedItems.map((group) => (
              <div
                key={group.name}
                role="group"
                aria-labelledby={`cmd-group-${group.name.replace(/\s+/g, '-')}`}
                className="space-y-0.5"
              >
                <div
                  id={`cmd-group-${group.name.replace(/\s+/g, '-')}`}
                  className="px-2.5 pt-1.5 pb-1 font-display text-[11px] font-semibold text-slate-500 dark:text-neutral-400"
                >
                  {group.name}
                </div>
                {group.items.map((item) => {
                  runningIndex += 1;
                  const itemIndex = runningIndex;
                  const isSelected = itemIndex === selectedIndex;
                  const Icon = item.icon;
                  const isCurrentView =
                    (item.group === 'Categories' && item.section === activeSection) ||
                    (item.group === 'Color Themes' && item.colorThemeId === colorTheme);

                  return (
                    <button
                      key={item.id}
                      id={`cmd-item-${item.id}`}
                      ref={(el) => {
                        optionRefs.current[item.id] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      tabIndex={-1}
                      onMouseEnter={() => setSelectedIndex(itemIndex)}
                      onClick={() => executeItem(item)}
                      className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-brand-50 dark:bg-brand-500/15 text-slate-900 dark:text-neutral-50 shadow-[inset_0_0_0_1px_rgba(var(--brand-600-rgb),0.18)] dark:shadow-[inset_0_0_0_1px_rgba(var(--brand-500-rgb),0.32)]'
                          : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-white dark:bg-neutral-900 border-brand-200 dark:border-brand-500/40 text-brand-700 dark:text-brand-300'
                              : 'bg-slate-50 dark:bg-white/[0.05] border-slate-200/80 dark:border-white/10 text-slate-500 dark:text-neutral-400'
                          }`}
                          aria-hidden="true"
                        >
                          {item.swatchHex ? (
                            <span
                              className="w-3.5 h-3.5 rounded-[4px] border border-black/15 dark:border-white/20"
                              style={{ backgroundColor: item.swatchHex }}
                            />
                          ) : (
                            <Icon className="w-3.5 h-3.5" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100 truncate flex items-center gap-2">
                            <span>{item.label}</span>
                            {isCurrentView && (
                              <span className="font-mono text-[10px] font-medium text-brand-700 dark:text-brand-300">
                                · Current
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                            {item.description}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isSelected && (
                          <CornerDownLeft
                            className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer Legend Strip */}
        <div className="px-4 py-2.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-white/10 font-mono text-[10px] text-slate-600 dark:text-neutral-300">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-white/10 font-mono text-[10px] text-slate-600 dark:text-neutral-300">
                ↵
              </kbd>
              <span>Jump</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-white/10 font-mono text-[10px] text-slate-600 dark:text-neutral-300">
                Ctrl+K
              </kbd>
              <span>Toggle</span>
            </span>
          </div>
          <span className="font-mono tabular-nums">
            {flatVisibleItems.length} {flatVisibleItems.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </div>
  );
}
