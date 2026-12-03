import { useMemo, useState } from 'react';
// eslint-disable-next-line no-unused-vars -- motion is used as <motion.div> in JSX
import { motion } from 'framer-motion';
import { Search, CornerDownLeft, ShieldQuestion } from 'lucide-react';
import { buildDocs, buildIndex, search, tokenize, ABSTAIN_BELOW } from '../lib/bm25';

const SUGGESTIONS = [
  'What is he working on now?',
  'Airflow Redshift pipeline',
  'voice agent',
  'retrieval benchmark nDCG',
  'llama.cpp inference',
  'how to contact',
];

function Highlight({ text, terms }) {
  return text.split(/(\s+)/).map((w, i) => {
    const hit = tokenize(w).some((t) => terms.some((q) => t.startsWith(q)));
    return hit ? <mark key={i} className="bg-transparent text-acc font-medium">{w}</mark> : <span key={i}>{w}</span>;
  });
}

// Mounted only while open (App wraps it in AnimatePresence), so every open starts with a fresh query.
export default function AskPalette({ onClose }) {
  const idx = useMemo(() => buildIndex(buildDocs()), []);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [{ results, ms }, setRun] = useState({ results: [], ms: 0 });


  const runQuery = (text) => {
    const s = performance.now();
    const r = text.trim() ? search(idx, text) : [];
    setQ(text);
    setSel(0);
    setRun({ results: r, ms: performance.now() - s });
  };

  const terms = useMemo(() => tokenize(q), [q]);
  const abstain = q.trim() && (results.length === 0 || results[0].score < ABSTAIN_BELOW);
  const top = results[0]?.score || 1;

  const go = (r) => {
    onClose();
    setTimeout(() => document.getElementById(r.doc.section)?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    if (abstain || !results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter') go(results[sel]);
  };

  return (
    <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] bg-black/60 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog" aria-label="Ask my portfolio"
            initial={{ y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0b0d13]/95 shadow-2xl overflow-hidden"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search size={18} className="text-acc shrink-0" />
              <input
                autoFocus
                value={q}
                onChange={(e) => runQuery(e.target.value)}
                onKeyDown={onKey}
                placeholder="Ask my portfolio… e.g. “Kafka”, “voice agent”, “evals”"
                className="flex-1 bg-transparent outline-none text-lg placeholder:text-white/30"
              />
              <kbd className="font-mono text-[10px] text-white/40 border border-white/15 rounded px-1.5 py-0.5">ESC</kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto">
              {!q.trim() && (
                <div className="p-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">Try a query</div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} onClick={() => runQuery(s)} className="px-3 py-1.5 rounded-full text-sm border border-white/10 text-white/70 hover:text-white hover:border-[var(--acc)] transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {abstain && (
                <div className="p-6 flex gap-4 items-start">
                  <ShieldQuestion className="text-acc shrink-0 mt-0.5" size={22} />
                  <div>
                    <div className="font-medium">No confident match, so I'm abstaining.</div>
                    <p className="text-sm text-white/50 mt-1 leading-relaxed">
                      The best score was {results[0] ? results[0].score.toFixed(2) : '0.00'}, below the {ABSTAIN_BELOW} threshold.
                      Better to say “I don't know” than to retrieve the wrong memory. Try a skill, tool or project name.
                    </p>
                  </div>
                </div>
              )}

              {!abstain && results.map((r, i) => (
                <button
                  key={r.doc.title + i}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => go(r)}
                  className={`w-full text-left px-5 py-4 border-b border-white/5 flex gap-4 transition-colors ${sel === i ? 'bg-white/[0.04]' : ''}`}
                >
                  <div className="font-mono text-xs text-white/30 pt-1 w-5">{String(i + 1).padStart(2, '0')}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium truncate">{r.doc.title}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-white/10 text-white/50 shrink-0">{r.doc.kind}</span>
                    </div>
                    <p className="text-sm text-white/50 line-clamp-2"><Highlight text={r.doc.snippet} terms={terms} /></p>
                  </div>
                  <div className="w-20 shrink-0 pt-1">
                    <div className="font-mono text-[11px] text-white/50 text-right mb-1">{r.score.toFixed(2)}</div>
                    <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-acc" style={{ width: `${(r.score / top) * 100}%` }} />
                    </div>
                  </div>
                  {sel === i && <CornerDownLeft size={14} className="text-white/40 mt-1.5 shrink-0" />}
                </button>
              ))}
            </div>

            <div className="px-5 py-2.5 border-t border-white/10 font-mono text-[10px] text-white/35 flex flex-wrap gap-x-4 gap-y-1 justify-between">
              <span>BM25 · k1=1.5 · b=0.75 · {idx.N} chunks · abstains below {ABSTAIN_BELOW}</span>
              <span>{q.trim() ? `${ms.toFixed(2)} ms` : '↑↓ to move · ↵ to open'}</span>
            </div>
          </motion.div>
    </motion.div>
  );
}
