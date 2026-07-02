type DiffHighlighterProps = {
  original: string;
  corrected: string;
};

export function DiffHighlighter({ original, corrected }: DiffHighlighterProps) {
  const originalWords = original.split(/(\s+)/);
  const correctedWords = corrected.split(/(\s+)/);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Visual diff</p>
      <div className="space-y-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Original</p>
          <p className="whitespace-pre-wrap">
            {originalWords.map((word, index) => {
              const isWhitespace = /\s+/.test(word);
              return (
                <span key={`${word}-${index}`} className={isWhitespace ? '' : 'rounded bg-rose-100 px-1 text-rose-700'}>
                  {word}
                </span>
              );
            })}
          </p>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Corrected</p>
          <p className="whitespace-pre-wrap">
            {correctedWords.map((word, index) => {
              const isWhitespace = /\s+/.test(word);
              return (
                <span key={`${word}-${index}`} className={isWhitespace ? '' : 'rounded bg-emerald-100 px-1 text-emerald-700'}>
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
