import { formatCount, sanitizeText } from '@/lib/utils';

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
  onFix: () => void;
  loading: boolean;
  mode: 'live' | 'manual';
  charCount: number;
};

export function Editor({ value, onChange, onFix, loading, mode, charCount }: EditorProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Your text</h2>
          <p className="text-sm text-slate-500">{mode === 'live' ? 'Live suggestions are enabled' : 'Manual mode is active'}</p>
        </div>
        <div className="text-sm font-medium text-slate-500">{formatCount(charCount)}</div>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type or paste your text here..."
        className="min-h-[260px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700 outline-none transition focus:border-emerald-400 focus:bg-white"
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">Tip: Press Ctrl + Enter to fix your text quickly.</p>
        <button
          onClick={onFix}
          disabled={loading || sanitizeText(value).length === 0}
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Processing…' : mode === 'live' ? 'Fix Now' : 'Fix Text'}
        </button>
      </div>
    </div>
  );
}
