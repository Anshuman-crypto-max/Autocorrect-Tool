'use client';

import { useEffect, useMemo, useState } from 'react';
import { Editor } from '@/components/Editor';
import { FixButton } from '@/components/FixButton';
import { Header } from '@/components/Header';
import { OutputPanel } from '@/components/OutputPanel';
import { debounce, sanitizeText } from '@/lib/utils';

const HISTORY_KEY = 'autocorrect-history';

export default function HomePage() {
  const [inputText, setInputText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [mode, setMode] = useState<'live' | 'manual'>('live');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10)));
  }, [history]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        void handleFix();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputText, mode]);

  const triggerCorrection = useMemo(
    () =>
      debounce(async (value: string) => {
        if (!value.trim()) {
          setCorrectedText('');
          return;
        }
        setLoading(true);
        try {
          const response = await fetch('/api/autocorrect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: value }),
          });
          const data = await response.json();
          setCorrectedText(data.correctedText || '');
          if (data.correctedText) {
            setHistory((prev) => [data.correctedText, ...prev].slice(0, 10));
          }
        } catch {
          setCorrectedText('The AI service is temporarily unavailable. Please try again in a moment.');
        } finally {
          setLoading(false);
        }
      }, 500),
    []
  );

  const handleFix = async () => {
    const trimmed = sanitizeText(inputText);
    if (!trimmed) {
      setCorrectedText('');
      return;
    }

    if (mode === 'live') {
      setLoading(true);
      try {
        const response = await fetch('/api/autocorrect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trimmed }),
        });
        const data = await response.json();
        setCorrectedText(data.correctedText || '');
        if (data.correctedText) {
          setHistory((prev) => [data.correctedText, ...prev].slice(0, 10));
        }
      } catch {
        setCorrectedText('The AI service is temporarily unavailable. Please try again in a moment.');
      } finally {
        setLoading(false);
      }
      return;
    }

    await triggerCorrection(trimmed);
  };

  useEffect(() => {
    if (mode !== 'live') return;
    if (!inputText.trim()) {
      setCorrectedText('');
      return;
    }
    void triggerCorrection(inputText);
  }, [inputText, mode, triggerCorrection]);

  const handleCopy = async () => {
    if (!correctedText) return;
    await navigator.clipboard.writeText(correctedText);
  };

  const handleClear = () => {
    setInputText('');
    setCorrectedText('');
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const [latest, ...rest] = history;
    setCorrectedText(latest);
    setHistory(rest);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),_transparent_30%),linear-gradient(135deg,_#f8fafc,_#eef2ff)] px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <Header mode={mode} onToggleMode={() => setMode(mode === 'live' ? 'manual' : 'live')} />

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Editor
            value={inputText}
            onChange={setInputText}
            onFix={handleFix}
            loading={loading}
            mode={mode}
            charCount={inputText.length}
          />

          <OutputPanel
            correctedText={correctedText}
            originalText={inputText}
            onCopy={handleCopy}
            onClear={handleClear}
            onUndo={handleUndo}
            historyCount={history.length}
          />
        </div>

        <div className="flex justify-center">
          <FixButton onClick={() => void handleFix()} loading={loading} />
        </div>
      </div>
    </main>
  );
}
