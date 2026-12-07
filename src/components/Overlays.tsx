import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  X,
  XCircle,
} from 'lucide-react';
import {
  getColorThemePreset,
  getDesignTokensExport,
  type ColorThemeId,
  type ShipmentRecord,
} from '../data/showcaseData';

export interface ToastItem {
  id: string;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 w-full max-w-sm pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto studio-card rounded-xl px-4 py-3 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : toast.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            ) : toast.tone === 'error' ? (
              <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100">{toast.title}</div>
              <div className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">{toast.detail}</div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => onDismiss(toast.id)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 rounded cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

interface ExportTokensModalProps {
  open: boolean;
  colorTheme: ColorThemeId;
  onClose: () => void;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function ExportTokensModal({ open, colorTheme, onClose, onNotify }: ExportTokensModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const activePreset = getColorThemePreset(colorTheme);
  const tokensExport = getDesignTokensExport(colorTheme);

  const handleCopy = () => {
    navigator.clipboard?.writeText(tokensExport).catch(() => {});
    setCopied(true);
    onNotify('Tokens copied', `Copied ${activePreset.name} CSS custom properties to clipboard.`, 'success');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 dark:bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl studio-card rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-4">
          <div>
            <h2 id="export-modal-title" className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Export Design Tokens
            </h2>
            <p className="text-xs text-slate-500 dark:text-neutral-400">
              IntoShip Studio · {activePreset.name} theme CSS variables
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="p-1.5 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <pre className="p-4 rounded-xl bg-slate-950 dark:bg-black/60 border border-transparent dark:border-white/10 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto max-h-72">
            {tokensExport}
          </pre>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="studio-btn-secondary px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="studio-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied CSS' : 'Copy CSS Tokens'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface SampleDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (batchName: string) => void;
}

export function SampleModalDialog({ open, onClose, onConfirm }: SampleDialogProps) {
  const [batchName, setBatchName] = useState('MUC-COLD-885');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 dark:bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md studio-card rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-4">
          <h2 id="sample-dialog-title" className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
            Queue New Thermal Batch
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="p-1.5 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onConfirm(batchName || 'MUC-COLD-885');
            onClose();
          }}
        >
          <div className="p-5 space-y-4">
            <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
              Assign a batch identifier before dispatching to the active thermal print spooler.
            </p>
            <div>
              <label htmlFor="modal-batch-id" className="block text-xs font-semibold text-slate-700 dark:text-neutral-300 mb-1.5">
                Batch Identifier
              </label>
              <input
                id="modal-batch-id"
                type="text"
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                className="w-full h-9 px-3 text-sm font-mono bg-white dark:bg-neutral-900 border border-slate-300 dark:border-white/15 rounded-lg text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="studio-btn-secondary px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="studio-btn-primary px-4 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer"
            >
              Dispatch Batch
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface RecordDrawerProps {
  record: ShipmentRecord | null;
  onClose: () => void;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function RecordDetailDrawer({ record, onClose, onNotify }: RecordDrawerProps) {
  if (!record) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 dark:bg-black/70 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white dark:bg-card border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent flex items-center justify-between gap-4">
          <div>
            <h2 id="drawer-title" className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
              Consignment {record.id}
            </h2>
            <p className="font-mono text-xs text-slate-500 dark:text-neutral-400">{record.sku}</p>
          </div>
          <button
            type="button"
            aria-label="Close drawer"
            onClick={onClose}
            className="p-1.5 text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-neutral-400">Product Description</div>
            <div className="text-sm font-semibold text-slate-900 dark:text-neutral-100">{record.product}</div>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10 text-xs">
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Status</span>
              <span className="font-semibold text-slate-900 dark:text-neutral-100">{record.status}</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Facility Zone</span>
              <span className="font-medium text-slate-900 dark:text-neutral-100">{record.zone}</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Assigned Carrier</span>
              <span className="font-medium text-slate-900 dark:text-neutral-100">{record.carrier}</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Total Units</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-neutral-100 tabular-nums">
                {record.units.toLocaleString()}
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Gross Weight</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-neutral-100 tabular-nums">
                {record.weightKg.toFixed(1)} kg
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-4">
              <span className="text-slate-500 dark:text-neutral-400">Last Scan</span>
              <span className="font-mono text-slate-700 dark:text-neutral-300 tabular-nums">{record.updatedAt}</span>
            </div>
          </div>

          {/* Crisp thermal label preview plinth inside drawer */}
          <div className="stage-grid-light dark:stage-grid-dark rounded-xl p-5 border border-slate-200 dark:border-white/10 flex flex-col items-center gap-2">
            <div className="studio-label-plinth-light dark:studio-label-plinth-dark bg-white rounded-md px-5 py-3 text-center">
              <div className="flex items-center justify-center gap-[2px] h-9 mb-1.5" aria-hidden="true">
                {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2].map((w, i) => (
                  <span
                    key={i}
                    style={{ width: `${w * 1.5}px` }}
                    className={`h-full ${i % 2 === 0 ? 'bg-slate-950' : 'bg-transparent'}`}
                  />
                ))}
              </div>
              <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-900">
                {record.sku}
              </div>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-neutral-400">300 DPI · Code 128</span>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-slate-50/70 to-slate-100/50 dark:from-white/[0.02] dark:to-white/[0.05] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="studio-btn-secondary px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-neutral-200 rounded-lg cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onNotify('Reprint queued', `Queued ${record.sku} thermal label for ${record.zone}.`, 'success');
              onClose();
            }}
            className="studio-btn-primary px-4 py-2 text-xs font-semibold text-white rounded-lg cursor-pointer"
          >
            Reprint Label
          </button>
        </div>
      </div>
    </div>
  );
}
