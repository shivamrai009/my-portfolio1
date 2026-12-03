import { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars -- motion is used as <motion.div> in JSX
import { motion } from 'framer-motion';

const LINES = [
  ['loading shivam-rai.gguf (Q4_K_M)', 'ok'],
  ['building BM25 index over portfolio', 'ok'],
  ['warming up embedding field', '156 vectors'],
  ['eval: memory retrieval nDCG@10', '0.868 ✓'],
  ['ready', ''],
];

export default function Boot({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (n < LINES.length) {
      const id = setTimeout(() => setN(n + 1), n === 0 ? 150 : 230);
      return () => clearTimeout(id);
    }
    const id = setTimeout(onDone, 380);
    return () => clearTimeout(id);
  }, [n, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#05060a] flex items-center justify-center px-6 cursor-pointer"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
    >
      <div className="w-full max-w-xl font-mono text-[13px] md:text-sm">
        {LINES.slice(0, n).map(([text, status], i) => (
          <div key={i} className="flex gap-2 py-1">
            <span className="text-acc">›</span>
            <span className="text-white/70">{text}</span>
            {status && (
              <>
                <span className="flex-1 border-b border-dotted border-white/15 mb-1.5" />
                <span className="text-acc">{status}</span>
              </>
            )}
            {!status && <span className="inline-block w-2 h-4 bg-acc animate-pulse" />}
          </div>
        ))}
        <div className="mt-6 text-[11px] text-white/25">click to skip</div>
      </div>
    </motion.div>
  );
}
