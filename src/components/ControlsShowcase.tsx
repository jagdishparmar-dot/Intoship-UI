import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Loader2,
  Minus,
  Plus,
  Printer,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';

interface ControlsShowcaseProps {
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const FACILITIES = [
  'Munich Cold Hub · DE-MUC-01',
  'Frankfurt Air Cargo · DE-FRA-04',
  'Rotterdam Port Terminal · NL-RTM-02',
  'Zurich Biologics Vault · CH-ZRH-03',
  'Antwerp Freight Annex · BE-ANR-01',
];

export function ControlsShowcase({ onNotify }: ControlsShowcaseProps) {
  // Buttons state
  const [splitOpen, setSplitOpen] = useState(false);
  const [simLoading, setSimLoading] = useState(false);

  // Inputs state
  const [searchQuery, setSearchQuery] = useState('SKU-4092');
  const [unitValue, setUnitValue] = useState('50.8');
  const [unitType, setUnitType] = useState<'mm' | 'in'>('mm');
  const [emailInput, setEmailInput] = useState('ops@intoship.cloud');
  const [notesInput, setNotesInput] = useState('Thermal calibration verified at 300 DPI for pallet batch #884.');

  // Combobox state
  const [comboOpen, setComboOpen] = useState(false);
  const [comboFilter, setComboFilter] = useState('');
  const [selectedFacility, setSelectedFacility] = useState(FACILITIES[0]);

  // Selection controls state
  const [segMode, setSegMode] = useState<'single' | 'batch' | 'sheet'>('batch');
  const [switches, setSwitches] = useState({
    autoVerify: true,
    quietMode: false,
    auditLog: true,
  });
  const [checkedItems, setCheckedItems] = useState<string[]>(['checksum', 'thermal']);
  const [radioTier, setRadioTier] = useState<'standard' | 'priority' | 'cryo'>('priority');
  const [dpiSlider, setDpiSlider] = useState(300);
  const [copiesCount, setCopiesCount] = useState(12);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput);

  const filteredFacilities = FACILITIES.filter((f) =>
    f.toLowerCase().includes(comboFilter.toLowerCase())
  );

  const allChecked = checkedItems.length === 3;
  const isIndeterminate = checkedItems.length > 0 && checkedItems.length < 3;

  const toggleMasterCheck = () => {
    if (allChecked) {
      setCheckedItems([]);
    } else {
      setCheckedItems(['checksum', 'thermal', 'manifest']);
    }
  };

  const toggleCheckItem = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerLoadingDemo = () => {
    setSimLoading(true);
    setTimeout(() => {
      setSimLoading(false);
      onNotify('Sync complete', 'Print queue synchronized with 3 active terminals.', 'success');
    }, 900);
  };

  return (
    <section id="section-controls" aria-label="Form Controls and Input Primitives" className="scroll-mt-20 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-50">
            01. Controls & Form Primitives
          </h2>
          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Beveled action hierarchy, validated fields, searchable comboboxes, and precision selectors.
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono tabular-nums">
          Focus Ring: 2px #C8340D · Control Height: 36px
        </span>
      </div>

      {/* Card 1: Button & Action Hierarchy */}
      <div className="studio-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Action Buttons & Split Menus</span>
          <span className="text-xs text-slate-500 dark:text-neutral-400">Primary · Secondary · Slate · Destructive</span>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNotify('Primary action', 'Generated batch thermal archive.', 'success')}
              className="studio-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export Batch</span>
            </button>

            <button
              type="button"
              onClick={() => onNotify('Secondary action', 'Copied label SVG markup.', 'info')}
              className="studio-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-800 dark:text-neutral-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Vector</span>
            </button>

            <button
              type="button"
              onClick={() => onNotify('Dark slate action', 'Sent job to Zebra ZT411 printer.', 'info')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white dark:text-neutral-950 bg-slate-900 dark:bg-neutral-100 hover:bg-slate-800 dark:hover:bg-neutral-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Direct</span>
            </button>

            <button
              type="button"
              onClick={() => onNotify('Destructive action', 'Cleared 4 failed jobs from queue.', 'warning')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-red-700 dark:text-red-300 bg-white dark:bg-red-500/10 hover:bg-red-50 dark:hover:bg-red-500/20 border border-red-200 dark:border-red-500/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Purge Queue</span>
            </button>

            <button
              type="button"
              onClick={triggerLoadingDemo}
              disabled={simLoading}
              className="studio-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-neutral-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              {simLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-brand-500" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{simLoading ? 'Syncing...' : 'Sync Nodes'}</span>
            </button>

            <button
              type="button"
              disabled
              className="studio-btn-secondary px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-neutral-400 rounded-lg whitespace-nowrap shrink-0 opacity-40 cursor-not-allowed"
            >
              Disabled
            </button>

            {/* Split Dropdown Button */}
            <div className="relative inline-flex">
              <button
                type="button"
                onClick={() => onNotify('Download PDF', 'Exported thermal 4x6 PDF sheet.', 'success')}
                className="studio-btn-secondary inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-2 text-sm font-medium text-slate-800 dark:text-neutral-100 rounded-l-lg border-r-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <span>Download PDF</span>
              </button>
              <button
                type="button"
                aria-label="More export formats"
                aria-expanded={splitOpen}
                onClick={() => setSplitOpen((o) => !o)}
                className="studio-btn-secondary inline-flex items-center justify-center px-2 py-2 text-slate-600 dark:text-neutral-300 rounded-r-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {splitOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 studio-card rounded-xl py-1 z-20">
                  {['PDF Thermal (4×6 in)', 'SVG Vector Bundle', 'PNG Archive (300 DPI)', 'CSV Manifest'].map(
                    (format) => (
                      <button
                        key={format}
                        type="button"
                        onClick={() => {
                          setSplitOpen(false);
                          onNotify('Format selected', `Prepared ${format} export.`, 'info');
                        }}
                        className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {format}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-neutral-400 mr-1">Compact Icon Bar:</span>
              <button
                type="button"
                aria-label="Filter items"
                onClick={() => onNotify('Filter toolbar', 'Opened quick filter attributes.', 'info')}
                className="studio-btn-secondary w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Print preview"
                onClick={() => onNotify('Print dialog', 'Previewing thermal media layout.', 'info')}
                className="studio-btn-secondary w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <Printer className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Refresh status"
                onClick={triggerLoadingDemo}
                className="studio-btn-secondary w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-neutral-300 hover:text-slate-900 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-slate-500 dark:text-neutral-400">
              All buttons enforce single-line <code className="font-mono text-slate-700 dark:text-neutral-200">whitespace-nowrap</code> &amp; 160ms cubic settling.
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Split: Form Inputs + Selection Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Form Inputs & Validation */}
        <div className="studio-card rounded-2xl flex flex-col overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Inputs, Combobox & Validation</span>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400">36px standard height</span>
          </div>

          <div className="p-5 sm:p-6 space-y-4 flex-1">
            {/* Search Input with clear */}
            <div>
              <label htmlFor="ctrl-search" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                Clearable Search Input
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="ctrl-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU, carrier, or hub..."
                  className="w-full h-9 pl-9 pr-8 text-sm bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-900 dark:text-neutral-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 rounded cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Two-column unit input + validated email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ctrl-dimension" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                  Physical Dimension
                </label>
                <div className="flex">
                  <input
                    id="ctrl-dimension"
                    type="number"
                    step="0.1"
                    value={unitValue}
                    onChange={(e) => setUnitValue(e.target.value)}
                    className="w-full h-9 px-3 text-sm font-mono tabular-nums bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-l-lg text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:z-10"
                  />
                  <select
                    aria-label="Dimension unit"
                    value={unitType}
                    onChange={(e) => setUnitType(e.target.value as 'mm' | 'in')}
                    className="h-9 px-2.5 text-xs font-medium bg-slate-50 dark:bg-neutral-800 border border-l-0 border-slate-300 dark:border-white/15 rounded-r-lg text-slate-700 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    <option value="mm">mm</option>
                    <option value="in">in</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ctrl-email" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                  Live Validated Field
                </label>
                <input
                  id="ctrl-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className={`w-full h-9 px-3 text-sm bg-white dark:bg-neutral-900 border rounded-lg text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 ${
                    emailValid
                      ? 'border-slate-300 dark:border-white/15 focus:ring-brand-600'
                      : 'border-red-300 dark:border-red-500/50 focus:ring-red-600'
                  }`}
                />
                <div
                  className={`mt-1.5 flex items-center gap-1.5 text-xs ${
                    emailValid ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {emailValid ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{emailValid ? 'Valid notification recipient' : 'Enter a valid email address'}</span>
                </div>
              </div>
            </div>

            {/* Searchable Combobox */}
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                Searchable Combobox (Facility Hub)
              </label>
              <button
                type="button"
                aria-expanded={comboOpen}
                onClick={() => setComboOpen((o) => !o)}
                className="w-full h-9 px-3 text-sm bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg flex items-center justify-between text-left hover:border-slate-400 dark:hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-brand-600 cursor-pointer"
              >
                <span className="truncate text-slate-900 dark:text-neutral-100">{selectedFacility}</span>
                <ChevronDown className="w-4 h-4 text-slate-400 dark:text-neutral-500 shrink-0" />
              </button>

              {comboOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 studio-card rounded-xl overflow-hidden z-20">
                  <div className="p-2 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03]">
                    <input
                      type="text"
                      value={comboFilter}
                      onChange={(e) => setComboFilter(e.target.value)}
                      placeholder="Filter hubs..."
                      className="w-full h-8 px-2.5 text-xs bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-md text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600"
                    />
                  </div>
                  <div className="max-h-44 overflow-y-auto py-1">
                    {filteredFacilities.length === 0 ? (
                      <div className="px-3 py-2.5 text-xs text-slate-500 dark:text-neutral-400">No matching facility hubs.</div>
                    ) : (
                      filteredFacilities.map((facility) => {
                        const active = facility === selectedFacility;
                        return (
                          <button
                            key={facility}
                            type="button"
                            onClick={() => {
                              setSelectedFacility(facility);
                              setComboOpen(false);
                              setComboFilter('');
                            }}
                            className={`w-full px-3 py-2 text-xs text-left flex items-center justify-between cursor-pointer ${
                              active
                                ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 font-semibold'
                                : 'text-slate-700 dark:text-neutral-200 hover:bg-slate-50 dark:hover:bg-white/[0.06]'
                            }`}
                          >
                            <span className="truncate">{facility}</span>
                            {active && <Check className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Textarea with live counter */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="ctrl-notes" className="text-xs font-semibold text-slate-700 dark:text-neutral-300">
                  Audit Manifest Notes
                </label>
                <span className="font-mono text-xs text-slate-500 dark:text-neutral-400 tabular-nums">
                  {notesInput.length} / 180
                </span>
              </div>
              <textarea
                id="ctrl-notes"
                rows={2}
                maxLength={180}
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                className="w-full p-3 text-sm bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Selection, Switches, Radio Cards & Precision Sliders */}
        <div className="studio-card rounded-2xl flex flex-col overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Selection & Precision Controls</span>
            <span className="font-mono text-xs text-slate-500 dark:text-neutral-400">Segmented · Radio · Range</span>
          </div>

          <div className="p-5 sm:p-6 space-y-5 flex-1">
            {/* Segmented Track */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-700 dark:text-neutral-200">Print Output Mode</div>
                <div className="text-xs text-slate-500 dark:text-neutral-400">Recessed studio track with active thumb</div>
              </div>
              <div className="studio-track inline-flex items-center gap-1 p-1 rounded-xl">
                {(['single', 'batch', 'sheet'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSegMode(m)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      segMode === m
                        ? 'studio-thumb text-slate-900 dark:text-neutral-50'
                        : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Switch Toggles & Indeterminate Checkbox Group */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-200/80 dark:border-white/10">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-700 dark:text-neutral-200">Switch Toggles</div>
                {(
                  [
                    { key: 'autoVerify', label: 'Auto-verify checksum' },
                    { key: 'quietMode', label: 'Suppress print chimes' },
                    { key: 'auditLog', label: 'Immutable audit trail' },
                  ] as const
                ).map((item) => (
                  <label key={item.key} className="flex items-center justify-between gap-3 cursor-pointer select-none">
                    <span className="text-xs text-slate-700 dark:text-neutral-300">{item.label}</span>
                    <span className="relative inline-flex items-center shrink-0">
                      <input
                        type="checkbox"
                        className="peer sr-only"
                        checked={switches[item.key]}
                        onChange={(e) =>
                          setSwitches((prev) => ({ ...prev, [item.key]: e.target.checked }))
                        }
                      />
                      <span className="w-9 h-5 bg-slate-300 dark:bg-white/20 rounded-full peer-checked:bg-brand-600 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2" />
                      <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform peer-checked:translate-x-4" />
                    </span>
                  </label>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 dark:text-neutral-200">Indeterminate Checkboxes</div>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={allChecked ? true : isIndeterminate ? 'mixed' : false}
                    onClick={toggleMasterCheck}
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                      allChecked || isIndeterminate
                        ? 'bg-brand-600 border-brand-600 text-white'
                        : 'bg-white dark:bg-neutral-900 border-slate-300 dark:border-white/20'
                    }`}
                  >
                    {allChecked && <Check className="w-3 h-3" strokeWidth={3} />}
                    {isIndeterminate && <Minus className="w-3 h-3" strokeWidth={3} />}
                  </button>
                  <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">Select All Checks</span>
                </label>

                <div className="pl-5 space-y-1.5">
                  {[
                    { id: 'checksum', label: 'GS1-128 Checksum' },
                    { id: 'thermal', label: 'Thermal Contrast' },
                    { id: 'manifest', label: 'Carrier Manifest' },
                  ].map((chk) => {
                    const checked = checkedItems.includes(chk.id);
                    return (
                      <label key={chk.id} className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCheckItem(chk.id)}
                          className="w-4 h-4 rounded border-slate-300 dark:border-white/20 accent-brand-600 cursor-pointer"
                        />
                        <span className="text-xs text-slate-700 dark:text-neutral-300">{chk.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Radio Card Group (Clean all-around hairline border, NO thick left accent stripe) */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-neutral-200">Radio Selection Cards</div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', title: 'Standard', desc: '48h SLA' },
                  { id: 'priority', title: 'Priority', desc: '12h SLA' },
                  { id: 'cryo', title: 'Cryo Chain', desc: '2h SLA' },
                ].map((opt) => {
                  const active = radioTier === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRadioTier(opt.id as 'standard' | 'priority' | 'cryo')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                        active
                          ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-500/15 dark:border-brand-500'
                          : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-neutral-100">{opt.title}</span>
                        <span
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            active ? 'border-brand-600 dark:border-brand-500' : 'border-slate-300 dark:border-white/25'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-500" />}
                        </span>
                      </div>
                      <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-neutral-400 mt-1">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Range Slider & Numeric Stepper */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="ctrl-dpi" className="text-xs font-semibold text-slate-700 dark:text-neutral-200">
                    Print Resolution
                  </label>
                  <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-400 tabular-nums">
                    {dpiSlider} DPI
                  </span>
                </div>
                <input
                  id="ctrl-dpi"
                  type="range"
                  min={150}
                  max={600}
                  step={50}
                  value={dpiSlider}
                  onChange={(e) => setDpiSlider(Number(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-neutral-200 mb-1.5">
                  Numeric Stepper (Copies)
                </span>
                <div className="inline-flex items-center border border-slate-300 dark:border-white/15 rounded-lg bg-white dark:bg-neutral-900 overflow-hidden">
                  <button
                    type="button"
                    aria-label="Decrease copies"
                    onClick={() => setCopiesCount((c) => Math.max(1, c - 1))}
                    className="w-9 h-9 inline-flex items-center justify-center text-slate-600 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white border-r border-slate-200 dark:border-white/15 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-14 text-center font-mono text-sm font-semibold text-slate-900 dark:text-neutral-100 tabular-nums">
                    {copiesCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase copies"
                    onClick={() => setCopiesCount((c) => Math.min(999, c + 1))}
                    className="w-9 h-9 inline-flex items-center justify-center text-slate-600 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-white border-l border-slate-200 dark:border-white/15 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
