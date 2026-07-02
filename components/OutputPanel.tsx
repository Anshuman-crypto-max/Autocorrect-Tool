import { DiffHighlighter } from './DiffHighlighter';

type OutputPanelProps = {
  correctedText: string;
  originalText: string;
  onCopy: () => void;
  onClear: () => void;
  onUndo: () => void;
  historyCount: number;
};

export function OutputPanel({
  correctedText,
  originalText,
  onCopy,
  onClear,
  onUndo,
  historyCount,
}: OutputPanelProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Corrected output</h2>
          <p className="text-sm text-slate-500">{historyCount} saved correction{historyCount === 1 ? '' : 's'} in history</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={onUndo}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Undo
          </button>
          <button
            onClick={onCopy}
            className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
          >
            Copy
          </button>
          <button
            onClick={onClear}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        value={correctedText}
        readOnly
        className="min-h-[220px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700 outline-none"
      />

      <div className="mt-4">
        <DiffHighlighter original={originalText} corrected={correctedText} />
      </div>
    </div>
  );
}
