type FixButtonProps = {
  onClick: () => void;
  loading: boolean;
};

export function FixButton({ onClick, loading }: FixButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? 'Correcting…' : 'Fix Text'}
    </button>
  );
}
