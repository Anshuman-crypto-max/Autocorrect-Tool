type HeaderProps = {
  mode: 'live' | 'manual';
  onToggleMode: () => void;
};

export function Header({ mode, onToggleMode }: HeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-600">AutoCorrect AI</p>
        <h1 className="text-2xl font-semibold text-slate-900">Polish your writing in seconds</h1>
      </div>
      <button
        onClick={onToggleMode}
        className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
      >
        Mode: {mode === 'live' ? 'Live' : 'Manual'}
      </button>
    </div>
  );
}
