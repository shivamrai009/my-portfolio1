import React, { useCallback, useEffect, useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars -- motion is used as <motion.div> in JSX
import { motion, AnimatePresence, useInView, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight, ArrowDown, Search, Menu, X, ExternalLink, Command } from 'lucide-react';
import {
  profile, quote, currentlyBuilding, stats, experience, education,
  projectCategories, projects, skills, journey, lessons, achievements,
} from './data';
import EmbeddingField from './components/EmbeddingField';
import AskPalette from './components/AskPalette';
import Boot from './components/Boot';
import Cursor from './components/Cursor';

const ACCENTS = [
  { name: 'Acid', hex: '#c6ff3d' },
  { name: 'Ion', hex: '#3de8ff' },
  { name: 'Ember', hex: '#ff7a45' },
];

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'now', label: 'Now' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Log' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

const ease = [0.22, 1, 0.36, 1];
const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease },
};

// ─────────────────────────── hooks ───────────────────────────
const fmtIST = () =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());

function useISTClock() {
  const [time, setTime] = useState(fmtIST);
  useEffect(() => {
    const id = setInterval(() => setTime(fmtIST()), 10000);
    return () => clearInterval(id);
  }, []);
  return time;
}

// ─────────────────────────── APP ───────────────────────────
export default function App() {
  const reduce = useReducedMotion();
  const [accent, setAccent] = useState(ACCENTS[0]);
  const [booted, setBooted] = useState(() => reduce || sessionStorage.getItem('booted') === '1');
  const [askOpen, setAskOpen] = useState(false);

  const finishBoot = useCallback(() => {
    sessionStorage.setItem('booted', '1');
    setBooted(true);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setAskOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div style={{ '--acc': accent.hex }} className="relative min-h-screen bg-[#05060a] text-[#e7e9ee] overflow-x-clip">
      <AnimatePresence>{!booted && <Boot key="boot" onDone={finishBoot} />}</AnimatePresence>
      <Cursor />
      <div className="grain" />
      <ScrollProgress />
      <Nav accent={accent} setAccent={setAccent} onAsk={() => setAskOpen(true)} />

      <Hero ready={booted} accent={accent.hex} onAsk={() => setAskOpen(true)} />
      <Marquee />
      <QuoteReveal />
      <ModelCard />
      <Now />
      <Experience />
      <Projects />
      <TrainingLog />
      <Toolkit />
      <Leaderboard />
      <Contact onAsk={() => setAskOpen(true)} />

      <AnimatePresence>{askOpen && <AskPalette key="ask" onClose={() => setAskOpen(false)} />}</AnimatePresence>
    </div>
  );
}

// ─────────────────────────── chrome ───────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-acc origin-left z-[70]" />;
}

function Nav({ accent, setAccent, onAsk }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-4 inset-x-0 z-50 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a href="#top" className="h-11 px-4 rounded-full flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 font-mono text-sm">
            <span className="w-2 h-2 rounded-full bg-acc animate-pulse" />
            shivam<span className="text-white/40">.rai</span>
          </a>

          <div className="hidden lg:flex h-11 px-1.5 items-center rounded-full bg-black/40 backdrop-blur-xl border border-white/10">
            {NAV.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="px-3.5 py-1.5 rounded-full text-sm text-white/60 hover:text-[#05060a] hover:bg-[var(--acc)] transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex h-11 px-3 items-center gap-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/10" title="Accent colour">
              {ACCENTS.map((a) => (
                <button
                  key={a.name}
                  aria-label={`${a.name} accent`}
                  onClick={() => setAccent(a)}
                  className="w-3.5 h-3.5 rounded-full transition-transform hover:scale-125"
                  style={{ background: a.hex, outline: accent.name === a.name ? `2px solid ${a.hex}` : 'none', outlineOffset: 3 }}
                />
              ))}
            </div>
            <button onClick={onAsk} className="h-11 px-4 rounded-full flex items-center gap-2 bg-acc text-[#05060a] font-medium text-sm hover:opacity-90 transition-opacity">
              <Search size={15} /> <span className="hidden sm:inline">Ask</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 font-mono text-[10px] bg-black/15 rounded px-1.5 py-0.5"><Command size={10} />K</kbd>
            </button>
            <button onClick={() => setOpen(true)} className="lg:hidden h-11 w-11 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-xl border border-white/10" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] bg-[#05060a] flex flex-col px-6 pt-6 pb-10"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease }}
          >
            <button onClick={() => setOpen(false)} className="self-end h-11 w-11 rounded-full flex items-center justify-center border border-white/15" aria-label="Close menu">
              <X size={18} />
            </button>
            <div className="mt-10 flex flex-col gap-2">
              {NAV.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}
                  className="text-5xl font-semibold tracking-tight flex items-baseline gap-4"
                >
                  <span className="font-mono text-sm text-acc">0{i + 1}</span>{l.label}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto flex gap-3">
              {ACCENTS.map((a) => (
                <button key={a.name} onClick={() => setAccent(a)} className="px-3 py-1.5 rounded-full text-xs font-mono border border-white/15 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: a.hex }} />{a.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─────────────────────────── shared ───────────────────────────
function SectionHead({ n, label, children, sub }) {
  return (
    <div className="mb-14 md:mb-20">
      <motion.div {...rise} className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-white/45">
        <span className="text-acc">{n}</span>
        <span className="h-px w-12 bg-white/20" />
        {label}
      </motion.div>
      <motion.h2 {...rise} transition={{ ...rise.transition, delay: 0.05 }} className="mt-5 text-5xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[0.92]">
        {children}
      </motion.h2>
      {sub && <motion.p {...rise} transition={{ ...rise.transition, delay: 0.1 }} className="mt-6 max-w-2xl text-lg text-white/55">{sub}</motion.p>}
    </div>
  );
}

const Em = ({ children }) => <em className="font-serif italic font-normal text-acc tracking-normal">{children}</em>;

function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-36 scroll-mt-10 ${className}`}>
      {children}
    </section>
  );
}

function Tags({ items, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <span key={t} className="font-mono text-[11px] px-2 py-1 rounded-md border border-white/10 text-white/55">{t}</span>
      ))}
    </div>
  );
}

function CountUp({ value }) {
  const m = value.match(/^([^0-9]*)([0-9]*\.?[0-9]+)(.*)$/);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const target = m ? parseFloat(m[2]) : 0;
  const decimals = m ? (m[2].split('.')[1] || '').length : 0;
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView || !target) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1500);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  if (!m) return <span>{value}</span>;
  return <span ref={ref}>{m[1]}{v.toFixed(decimals)}{m[3]}</span>;
}

function Spotlight({ className = '', children }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return <div onMouseMove={onMove} className={`spotlight ${className}`}>{children}</div>;
}

// ─────────────────────────── HERO ───────────────────────────
function Hero({ ready, accent, onAsk }) {
  const time = useISTClock();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[700px] overflow-hidden">
      <EmbeddingField accent={accent} />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,#05060a_85%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none bg-gradient-to-t from-[#05060a] via-[#05060a]/80 to-transparent" />

      <div className="hidden md:block absolute top-24 right-8 z-10 font-mono text-[11px] text-white/40 text-right leading-relaxed pointer-events-none">
        fig. 01: embedding space<br />
        <span className="text-white/60">move your cursor: it's the query vector.</span><br />
        nearest neighbours light up.
      </div>

      <motion.div style={{ y, opacity: fade }} className="relative z-10 h-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col justify-end pb-8 md:pb-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
          className="inline-flex self-start items-center gap-2 font-mono text-[11px] md:text-xs px-3 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-acc" /> AI/ML Engineer @ Oolka · IIT Roorkee ’26
        </motion.div>

        <h1 className="font-semibold tracking-[-0.06em] leading-[0.8] text-[19vw] md:text-[13.5vw] select-none" aria-label={profile.name}>
          {['SHIVAM', 'RAI'].map((word, wi) => (
            <span key={word} className="block overflow-hidden pb-[0.04em]">
              {word.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className={`inline-block ${wi === 1 ? 'text-outline' : ''}`}
                  initial={{ y: '105%' }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 0.9, ease, delay: 0.1 + wi * 0.12 + i * 0.035 }}
                >
                  {ch}
                </motion.span>
              ))}
              {wi === 1 && (
                <motion.span className="inline-block text-acc" initial={{ scale: 0 }} animate={ready ? { scale: 1 } : {}} transition={{ delay: 0.9, type: 'spring' }}>.</motion.span>
              )}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.75, duration: 0.8, ease }}
          className="mt-8 grid md:grid-cols-12 gap-6 md:gap-8 items-end"
        >
          <p className="md:col-span-5 text-2xl md:text-[2rem] leading-[1.15] tracking-tight">
            I engineer AI that <Em>remembers</Em>, and the evals that prove it.
          </p>

          <button
            onClick={onAsk}
            className="pointer-events-auto md:col-span-4 group flex items-center gap-3 h-14 px-5 rounded-2xl border border-white/15 bg-black/50 backdrop-blur-xl hover:border-[var(--acc)] transition-colors text-left"
          >
            <Search size={18} className="text-acc shrink-0" />
            <span className="flex-1 text-white/45 group-hover:text-white/70 transition-colors truncate">Ask my portfolio anything…</span>
            <kbd className="hidden md:inline font-mono text-[10px] text-white/40 border border-white/15 rounded px-1.5 py-0.5">⌘K</kbd>
          </button>

          <div className="md:col-span-3 grid grid-cols-2 gap-4 font-mono text-[11px] uppercase tracking-wider text-white/45">
            <div>
              <div className="text-white/25">Local time</div>
              <div className="text-white/80 mt-1">BLR {time} IST</div>
            </div>
            <div>
              <div className="text-white/25">Focus</div>
              <div className="text-white/80 mt-1">Memory &amp; evals</div>
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.2 }}
          className="pointer-events-auto mt-8 self-start inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-acc transition-colors"
        >
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ArrowDown size={14} /></motion.span>
          scroll to explore
        </motion.a>
      </motion.div>
    </section>
  );
}

// ─────────────────────────── MARQUEE ───────────────────────────
const ROW_A = ['RAG', 'Embeddings', 'Rerankers', 'nDCG@10', 'llama.cpp', 'GGUF', 'Multi-agent', 'Voice agents', 'Graph-RAG', 'PyTorch'];
const ROW_B = ['Spring Boot', 'FastAPI', 'Kafka', 'Airflow', 'Redshift', 'PostgreSQL', 'AWS EC2', 'Docker', 'nginx', 'Next.js'];

function MarqueeRow({ items, rev }) {
  return (
    <div className="overflow-hidden">
      <div className={`marquee ${rev ? 'marquee-rev' : ''}`}>
        {[...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-3xl md:text-5xl font-semibold tracking-tight whitespace-nowrap">
            <span className={i % 2 ? 'text-outline' : ''}>{w}</span>
            <span className="text-acc text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Marquee() {
  return (
    <div className="relative py-10 md:py-14 border-y border-white/10 -rotate-[1.5deg] scale-[1.03] bg-[#07080d] space-y-4">
      <MarqueeRow items={ROW_A} />
      <MarqueeRow items={ROW_B} rev />
    </div>
  );
}

// ─────────────────────────── QUOTE ───────────────────────────
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)']);
  return <motion.span style={{ opacity, filter: blur }} className="inline-block mr-[0.25em]">{children}</motion.span>;
}

function QuoteReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = quote.text.split(' ');
  return (
    <Section className="!py-32 md:!py-48">
      <div ref={ref} className="max-w-5xl">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-white/40 mb-8">// a rule I build by</div>
        <p className="font-serif text-[2.6rem] md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight">
          <span className="text-acc">“</span>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
          ))}
          <span className="text-acc">”</span>
        </p>
        <motion.div {...rise} className="mt-10 flex flex-wrap items-center gap-4 font-mono text-sm">
          <span className="h-px w-10 bg-acc" />
          <span className="text-white/80">{quote.author}</span>
          <span className="text-white/35">·</span>
          <span className="text-white/45">{quote.note}</span>
        </motion.div>
      </div>
    </Section>
  );
}

// ─────────────────────────── ABOUT: MODEL CARD ───────────────────────────
const CardField = ({ k, children }) => (
  <div>
    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-acc mb-2">{k}</div>
    {children}
  </div>
);

function ModelCard() {
  const tags = ['rag', 'embeddings', 'retrieval-evals', 'llm-inference', 'data-pipelines', 'spring-boot', 'airflow', 'aws'];
  return (
    <Section id="about">
      <SectionHead n="01" label="About">Model card: <Em>shivam-rai</Em></SectionHead>

      <div className="grid lg:grid-cols-12 gap-6">
        <motion.div {...rise} className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden">
          <div className="px-6 md:px-8 py-5 border-b border-white/10 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm"><span className="text-white/40">shivamrai009 /</span> shivam-rai</span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-acc text-[#05060a] font-semibold">v2026</span>
            <span className="ml-auto font-mono text-[11px] text-white/35">updated Dec 2026</span>
          </div>
          <div className="p-6 md:p-8 space-y-7">
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => <span key={t} className="font-mono text-[11px] px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/60">#{t}</span>)}
            </div>
            <CardField k="Model description">
              <p className="text-lg leading-relaxed text-white/75">{profile.intro}</p>
            </CardField>
            <CardField k="Fine-tuned at">
              <p className="leading-relaxed text-white/65">
                <b className="text-white font-medium">Oolka</b>: shipped a Sheets → warehouse product, a GPU embeddings API and the benchmarks that chose production models.{' '}
                <b className="text-white font-medium">HelloAgentic AI</b>: multi-agent pipelines and a router that cut LLM cost by ~30%.
              </p>
            </CardField>
            <div className="grid sm:grid-cols-2 gap-6">
              <CardField k="Pre-training">
                <p className="text-white/80">{education.school}</p>
                <p className="text-sm text-white/45 mt-1">{education.degree} · {education.period}</p>
              </CardField>
              <CardField k="Intended use">
                <p className="text-white/80">RAG &amp; AI memory, retrieval evals, LLM inference, data pipelines, backend services.</p>
              </CardField>
            </div>
          </div>
        </motion.div>

        <motion.div {...rise} transition={{ ...rise.transition, delay: 0.1 }} className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col">
          <div className="px-6 md:px-8 py-5 border-b border-white/10 font-mono text-xs uppercase tracking-[0.2em] text-white/45">Evaluation results</div>
          <div className="flex-1 divide-y divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-6 md:px-8 py-4 flex items-center justify-between gap-6 group hover:bg-white/[0.02] transition-colors">
                <span className="text-sm text-white/55 group-hover:text-white/80 transition-colors">{s.label}</span>
                <span className="font-mono text-2xl md:text-3xl font-semibold text-acc tabular-nums shrink-0"><CountUp value={s.value} /></span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

// ─────────────────────────── NOW ───────────────────────────
const NOW_STEPS = [
  ['store()', 'decide what an agent should remember'],
  ['retrieve()', 'dense + rerank, top-k'],
  ['abstain()', 'reject queries memory cannot answer'],
  ['eval()', 'nDCG@10 · recall · p95 · storage'],
];

function Now() {
  const [step, setStep] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % NOW_STEPS.length), 1400);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <Section id="now">
      <SectionHead n="02" label="Currently working on" sub={currentlyBuilding.summary}>
        AI architecture:<br />memory &amp; <Em>evals</Em>
      </SectionHead>

      <div className="grid lg:grid-cols-12 gap-6">
        <motion.div ref={ref} {...rise} className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#07080d] p-6 md:p-8 font-mono text-sm">
          <div className="flex items-center justify-between mb-6">
            <span className="text-white/40 text-xs">run: memory-evals / active</span>
            <span className="flex items-center gap-2 text-xs text-acc"><span className="w-2 h-2 rounded-full bg-acc animate-ping" />training</span>
          </div>
          <div className="space-y-3">
            {NOW_STEPS.map(([fn, desc], i) => (
              <div key={fn} className={`flex gap-3 transition-all duration-500 ${i === step ? 'opacity-100 translate-x-1' : 'opacity-35'}`}>
                <span className="text-white/30">{String(i + 1).padStart(2, '0')}</span>
                <span className={i === step ? 'text-acc' : 'text-white/70'}>{fn}</span>
                <span className="text-white/50 hidden sm:inline">→ {desc}</span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <div className="flex justify-between text-[11px] text-white/35 mb-2"><span>progress</span><span>step {step + 1}/{NOW_STEPS.length}</span></div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div className="h-full bg-acc" animate={{ width: `${((step + 1) / NOW_STEPS.length) * 100}%` }} transition={{ duration: 0.6, ease }} />
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 grid gap-4">
          {currentlyBuilding.items.map((it, i) => (
            <motion.div key={it.label} {...rise} transition={{ ...rise.transition, delay: i * 0.08 }}>
              <Spotlight className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-7 flex gap-5 hover:border-white/20 transition-colors h-full">
                <span className="font-serif italic text-4xl text-acc leading-none">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold mb-1.5">{it.label}</h3>
                  <p className="text-white/55 leading-relaxed">{it.text}</p>
                </div>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─────────────────────────── EXPERIENCE ───────────────────────────
function Experience() {
  return (
    <Section id="experience">
      <SectionHead n="03" label="Experience">Where I've <Em>shipped</Em></SectionHead>
      <div className="space-y-24">
        {experience.map((job) => (
          <div key={job.company} className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <motion.h3 {...rise} className="text-5xl md:text-6xl font-semibold tracking-[-0.04em]">{job.company}</motion.h3>
                <motion.div {...rise} className="mt-4 space-y-1.5">
                  <div className="text-lg text-white/80">{job.role}</div>
                  <div className="font-mono text-xs text-white/45">{job.period} · {job.location}</div>
                  {job.current && (
                    <div className="inline-flex items-center gap-2 mt-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-acc-soft text-acc border border-acc-soft">
                      <span className="w-1.5 h-1.5 rounded-full bg-acc animate-pulse" /> current
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              {job.projects.map((p, i) => (
                <motion.div key={p.name} {...rise}>
                  <Spotlight className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8 hover:border-white/20 transition-colors">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4">
                      <span className="font-mono text-xs text-acc">{String(i + 1).padStart(2, '0')}</span>
                      <h4 className="text-xl md:text-2xl font-semibold tracking-tight flex-1">{p.name}</h4>
                      {p.period && <span className="font-mono text-[11px] text-white/40">{p.period}</span>}
                    </div>
                    <ul className="space-y-3">
                      {p.points.map((pt, j) => (
                        <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-white/60">
                          <span className="text-acc mt-[3px] text-xs">▸</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <Tags items={p.tags} className="mt-5" />
                  </Spotlight>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─────────────────────────── PROJECTS ───────────────────────────
function ProjectCard({ p, i, big }) {
  return (
    <Spotlight className={`group h-full flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] hover:border-white/25 transition-colors ${big ? 'p-7 md:p-9 min-h-[360px]' : 'p-6 md:p-7 min-h-[320px]'}`}>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-white/40">
        <span>P/{String(i + 1).padStart(2, '0')} · {p.category}</span>
        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-acc group-hover:text-[#05060a] group-hover:border-transparent transition-all group-hover:rotate-45">
          <ArrowUpRight size={16} />
        </a>
      </div>
      <h3 className={`mt-6 font-semibold tracking-[-0.03em] leading-[1.05] ${big ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{p.title}</h3>
      <p className="mt-3 text-white/55 leading-relaxed flex-1">{p.description}</p>
      <div className="mt-6 font-serif italic text-2xl text-acc">{p.metric}</div>
      <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <Tags items={p.tags.slice(0, 4)} />
        <div className="flex gap-3 text-sm">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/55 hover:text-white"><Github size={15} /> Code</a>
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/55 hover:text-acc"><ExternalLink size={15} /> Live</a>}
        </div>
      </div>
    </Spotlight>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const ordered = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const shown = ordered.filter((p) => filter === 'All' || p.category === filter);

  return (
    <Section id="projects">
      <SectionHead n="04" label="Projects">Things I've <Em>built</Em></SectionHead>

      <div className="flex flex-wrap gap-2 mb-10">
        {projectCategories.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`relative px-4 py-2 rounded-full text-sm border transition-colors ${filter === c ? 'text-[#05060a] border-transparent' : 'text-white/60 border-white/10 hover:text-white'}`}
            >
              {filter === c && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-acc" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{c} <span className="font-mono text-[10px] opacity-60">{count}</span></span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid md:grid-cols-6 gap-4">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => {
            const big = p.featured && filter === 'All';
            return (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease }}
                className={big ? 'md:col-span-3' : 'md:col-span-3 lg:col-span-2'}
              >
                <ProjectCard p={p} i={i} big={big} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <motion.a {...rise} href={profile.github} target="_blank" rel="noopener noreferrer" className="mt-12 inline-flex items-center gap-2 font-mono text-sm text-white/60 hover:text-acc transition-colors">
        all repositories on GitHub <ArrowUpRight size={16} />
      </motion.a>
    </Section>
  );
}

// ─────────────────────────── JOURNEY: TRAINING LOG ───────────────────────────
const LOSS = [2.4, 1.75, 1.2, 0.85, 0.55, 0.36];
const CW = 640, CH = 300, PAD = 40;

function TrainingLog() {
  const pts = journey.map((j, i) => ({
    ...j,
    x: PAD + (i * (CW - PAD * 2)) / (journey.length - 1),
    y: PAD + (1 - LOSS[i] / 2.6) * (CH - PAD * 2),
  }));
  const d = pts.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = pts[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  }, '');
  const [active, setActive] = useState(journey.length - 1);

  return (
    <Section id="journey">
      <SectionHead n="05" label="Learning journey" sub="Every phase lowered the loss. (The y-axis is illustrative; the work is real.)">
        Training <Em>log</Em>
      </SectionHead>

      <div className="grid lg:grid-cols-12 gap-6">
        <motion.div {...rise} className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#07080d] p-5 md:p-8">
          <div className="flex justify-between font-mono text-[11px] text-white/40 mb-3">
            <span>loss ↓</span><span>epoch →</span>
          </div>
          <svg viewBox={`0 0 ${CW} ${CH}`} className="w-full h-auto overflow-visible">
            {[0, 1, 2, 3].map((g) => (
              <line key={g} x1={PAD} x2={CW - PAD} y1={PAD + (g * (CH - PAD * 2)) / 3} y2={PAD + (g * (CH - PAD * 2)) / 3} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
            ))}
            <motion.path
              d={`${d} L ${pts[pts.length - 1].x} ${CH - PAD} L ${pts[0].x} ${CH - PAD} Z`}
              fill="var(--acc)" initial={{ opacity: 0 }} whileInView={{ opacity: 0.07 }} viewport={{ once: true }} transition={{ delay: 1.2, duration: 1 }}
            />
            <motion.path
              d={d} fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease }}
            />
            {pts.map((p, i) => (
              <g key={i} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <circle cx={p.x} cy={p.y} r="18" fill="transparent" />
                <circle cx={p.x} cy={p.y} r={active === i ? 7 : 4.5} fill={active === i ? 'var(--acc)' : '#05060a'} stroke="var(--acc)" strokeWidth="2" style={{ transition: 'all .25s' }} />
                <text x={p.x} y={CH - 8} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono" fill={active === i ? 'var(--acc)' : 'rgba(255,255,255,0.4)'}>{p.year}</text>
              </g>
            ))}
          </svg>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-4 flex gap-4 items-baseline min-h-[3.5rem]">
              <span className="font-mono text-xs text-acc shrink-0">epoch {pts[active].year}</span>
              <div>
                <div className="font-semibold">{pts[active].title}</div>
                <div className="text-sm text-white/50">{pts[active].text}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div {...rise} transition={{ ...rise.transition, delay: 0.1 }} className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-acc mb-6">Eval notes · lessons that stuck</div>
          <ol className="space-y-5">
            {lessons.map((l, i) => {
              const [head, ...rest] = l.split(':');
              const body = rest.join(':').trim();
              return (
                <li key={l} className="flex gap-4">
                  <span className="font-serif italic text-2xl text-white/25 leading-none w-6 shrink-0">{i + 1}</span>
                  <p className="text-[15px] leading-relaxed text-white/55"><span className="text-white font-medium">{head}.</span> {body.charAt(0).toUpperCase() + body.slice(1)}</p>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-6 gap-3">
        {journey.map((j, i) => (
          <button
            key={j.title}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`text-left rounded-2xl border p-4 transition-colors ${active === i ? 'border-[var(--acc)] bg-acc-soft' : 'border-white/10 hover:border-white/20'}`}
          >
            <div className="font-mono text-[11px] text-acc">{j.year}</div>
            <div className="mt-1 text-sm font-medium leading-snug">{j.title}</div>
          </button>
        ))}
      </div>
    </Section>
  );
}

// ─────────────────────────── TOOLKIT ───────────────────────────
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');

function Toolkit() {
  const [tab, setTab] = useState(0);
  return (
    <Section id="skills">
      <SectionHead n="06" label="Stack">The <Em>toolkit</Em></SectionHead>
      <motion.div {...rise} className="rounded-3xl border border-white/10 bg-[#07080d] overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/35">~/shivam/stack: zsh</span>
        </div>
        <div className="flex overflow-x-auto border-b border-white/10">
          {skills.map((s, i) => (
            <button
              key={s.group}
              onClick={() => setTab(i)}
              className={`px-5 py-3 font-mono text-xs whitespace-nowrap border-r border-white/10 transition-colors ${tab === i ? 'bg-acc text-[#05060a]' : 'text-white/50 hover:text-white'}`}
            >
              {s.group}
            </button>
          ))}
        </div>
        <div className="p-6 md:p-10 font-mono text-sm min-h-[300px]">
          <div className="text-white/45"><span className="text-acc">➜</span> <span className="text-white/70">~</span> stack list --group <span className="text-acc">{slug(skills[tab].group)}</span></div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-3" exit={{ opacity: 0 }}>
              {skills[tab].items.map((it, i) => (
                <motion.div
                  key={it}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="text-acc">✓</span>{it}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 text-white/30">{skills[tab].items.length} packages · all in active use</div>
        </div>
      </motion.div>
    </Section>
  );
}

// ─────────────────────────── ACHIEVEMENTS ───────────────────────────
function Leaderboard() {
  return (
    <Section id="achievements">
      <SectionHead n="07" label="Achievements">Leader<Em>boards</Em></SectionHead>
      <div className="border-t border-white/10">
        {achievements.map((a, i) => {
          const num = a.detail.match(/\d{3,}/)?.[0];
          return (
            <motion.div
              key={a.title}
              {...rise}
              transition={{ ...rise.transition, delay: i * 0.06 }}
              className="group grid grid-cols-12 items-center gap-4 py-7 md:py-9 border-b border-white/10 hover:bg-white/[0.02] transition-colors"
            >
              <span className="col-span-1 font-mono text-xs text-white/35">0{i + 1}</span>
              <span className="col-span-5 md:col-span-4 text-2xl md:text-4xl font-semibold tracking-tight group-hover:text-acc transition-colors">{a.title}</span>
              <span className="col-span-6 md:col-span-4 text-white/55">{a.detail}</span>
              <span className="hidden md:block col-span-3 text-right font-serif italic text-5xl text-white/15 group-hover:text-acc transition-colors">{num ? `#${num}` : '★'}</span>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

// ─────────────────────────── CONTACT ───────────────────────────
function Magnetic({ children, className = '', ...rest }) {
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <a
      {...rest}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      style={{ transform: `translate(${t.x}px, ${t.y}px)`, transition: 'transform .25s cubic-bezier(.22,1,.36,1)' }}
      className={className}
    >
      {children}
    </a>
  );
}

function Contact({ onAsk }) {
  const time = useISTClock();
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10">
      <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-[160px] opacity-20 bg-acc pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-28 md:pt-40 pb-10">
        <motion.div {...rise} className="font-mono text-xs uppercase tracking-[0.25em] text-white/45 flex items-center gap-4">
          <span className="text-acc">08</span><span className="h-px w-12 bg-white/20" />Contact
        </motion.div>
        <motion.h2 {...rise} className="mt-6 text-[13vw] md:text-[9vw] font-semibold tracking-[-0.05em] leading-[0.88]">
          Let's build<br />something <Em>measurable.</Em>
        </motion.h2>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Magnetic href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 h-16 px-8 rounded-full bg-acc text-[#05060a] text-base md:text-lg font-medium glow-acc">
            <Mail size={20} /> {profile.email}
          </Magnetic>
          <Magnetic href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-16 px-7 rounded-full border border-white/15 hover:border-[var(--acc)] transition-colors">
            <Linkedin size={18} /> LinkedIn
          </Magnetic>
          <Magnetic href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-16 px-7 rounded-full border border-white/15 hover:border-[var(--acc)] transition-colors">
            <Github size={18} /> GitHub
          </Magnetic>
        </div>

        <div className="mt-28 pt-6 border-t border-white/10 grid md:grid-cols-4 gap-4 font-mono text-[11px] uppercase tracking-wider text-white/40">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Bengaluru · {time} IST</span>
          <button onClick={onAsk} className="text-left uppercase hover:text-acc transition-colors">Press ⌘K to query this site</button>
          <a href="#top" className="md:text-right hover:text-acc transition-colors">Back to top ↑</a>
        </div>
      </div>
    </section>
  );
}
