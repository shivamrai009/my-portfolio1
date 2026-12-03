import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars -- motion is used as <motion.div> in JSX
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github, Linkedin, Mail, ExternalLink, ArrowUpRight, ArrowRight, Sun, Palette, Menu, X,
  Brain, Server, Database, Cloud, Code, Briefcase, GraduationCap, Trophy, Quote,
  MapPin, Sparkles, Layers, Gauge, Lightbulb, Rocket,
} from 'lucide-react';
import {
  profile, quote, currentlyBuilding, stats, experience, education,
  projectCategories, projects, skills, journey, lessons, achievements,
} from './data';

// ─────────────────────────── THEMES ───────────────────────────
const themes = [
  {
    name: 'Dark Void', isDark: true,
    colors: {
      bg: '#020617', textMain: '#e2e8f0', textMuted: '#94a3b8',
      accent: '#22d3ee', accentGradient: '#a78bfa',
      glassBg: 'rgba(255,255,255,0.04)', glassBorder: 'rgba(255,255,255,0.09)',
      glow1: 'rgba(124,58,237,0.22)', glow2: 'rgba(8,145,178,0.16)',
    },
  },
  {
    name: 'Daylight Blue', isDark: false,
    colors: {
      bg: '#f8fafc', textMain: '#0f172a', textMuted: '#475569',
      accent: '#2563eb', accentGradient: '#7c3aed',
      glassBg: 'rgba(15,23,42,0.035)', glassBorder: 'rgba(15,23,42,0.09)',
      glow1: 'rgba(59,130,246,0.15)', glow2: 'rgba(139,92,246,0.15)',
    },
  },
  {
    name: 'Sunset Warmth', isDark: false,
    colors: {
      bg: '#fff7ed', textMain: '#431407', textMuted: '#9a3412',
      accent: '#ea580c', accentGradient: '#db2777',
      glassBg: 'rgba(67,20,7,0.04)', glassBorder: 'rgba(67,20,7,0.09)',
      glow1: 'rgba(234,88,12,0.15)', glow2: 'rgba(219,39,119,0.15)',
    },
  },
  {
    name: 'Neo Mint', isDark: false,
    colors: {
      bg: '#f0fdf4', textMain: '#064e3b', textMuted: '#166534',
      accent: '#059669', accentGradient: '#0d9488',
      glassBg: 'rgba(6,78,59,0.04)', glassBorder: 'rgba(6,78,59,0.09)',
      glow1: 'rgba(16,185,129,0.15)', glow2: 'rgba(20,184,166,0.15)',
    },
  },
];

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'now', label: 'Now' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const skillIcons = { brain: Brain, server: Server, database: Database, cloud: Cloud, code: Code };

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

// ─────────────────────────── APP ───────────────────────────
const App = () => {
  const [themeIndex, setThemeIndex] = useState(0);
  const t = themes[themeIndex].colors;

  return (
    <div
      className="relative min-h-screen font-sans antialiased transition-colors duration-700 overflow-x-hidden selection:bg-[var(--accent)] selection:text-white"
      style={{
        backgroundColor: t.bg,
        color: t.textMain,
        '--bg-main': t.bg,
        '--text-main': t.textMain,
        '--text-muted': t.textMuted,
        '--accent': t.accent,
        '--accent-grad': t.accentGradient,
        '--glass-bg': t.glassBg,
        '--glass-border': t.glassBorder,
        // Translucent variants (hex + alpha) because Tailwind 3 can't apply /opacity to CSS-variable colours
        '--accent-a10': `${t.accent}1a`,
        '--accent-a15': `${t.accent}26`,
        '--accent-a30': `${t.accent}4d`,
        '--accent-a40': `${t.accent}66`,
        '--accent-a60': `${t.accent}99`,
        '--accent-grad-a10': `${t.accentGradient}1a`,
        '--accent-grad-a15': `${t.accentGradient}26`,
        '--bg-main-a90': `${t.bg}e6`,
        '--bg-main-a95': `${t.bg}f2`,
      }}
    >
      {/* Background glows + grid */}
      <div className="fixed -top-40 -left-40 w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000" style={{ backgroundColor: t.glow1 }} />
      <div className="fixed -bottom-48 -right-40 w-[640px] h-[640px] rounded-full blur-[130px] pointer-events-none transition-colors duration-1000" style={{ backgroundColor: t.glow2 }} />
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(${t.glassBorder} 1px, transparent 1px), linear-gradient(90deg, ${t.glassBorder} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top, black 20%, transparent 70%)',
        }}
      />

      <Navbar theme={themes[themeIndex]} onCycleTheme={() => setThemeIndex((i) => (i + 1) % themes.length)} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <Hero />
        <QuoteBand />
        <About />
        <Now />
        <Experience />
        <Projects />
        <Skills />
        <Journey />
        <Achievements />
        <Contact />
        <footer className="py-10 border-t border-[var(--glass-border)] text-center text-sm text-[var(--text-muted)]">
          © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind CSS &amp; Framer Motion
        </footer>
      </div>
    </div>
  );
};

// ─────────────────────────── NAVBAR ───────────────────────────
const Navbar = ({ theme, onCycleTheme }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl bg-[var(--glass-bg)] border-b border-[var(--glass-border)]' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-bold text-lg tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]">SR</span>
          <span className="text-[var(--text-muted)] font-normal">.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="px-3 py-2 rounded-lg text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--glass-bg)] transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onCycleTheme}
            title={`Theme: ${theme.name} (click to change)`}
            aria-label="Change colour theme"
            className="p-2.5 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:scale-110 transition-transform"
          >
            {theme.isDark ? <Sun size={18} /> : <Palette size={18} />}
          </button>
          <button onClick={() => setOpen((o) => !o)} className="md:hidden p-2.5 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)]" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden backdrop-blur-xl bg-[var(--bg-main-a90)] border-b border-[var(--glass-border)]"
          >
            <div className="px-6 py-3 flex flex-col">
              {navLinks.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="py-2.5 text-[var(--text-muted)] hover:text-[var(--text-main)]">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─────────────────────────── HERO ───────────────────────────
const Hero = () => (
  <header id="top" className="pt-32 md:pt-40 pb-20 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--accent)] text-xs font-medium tracking-wide mb-6 backdrop-blur-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
        </span>
        AI/ML Engineer Intern @ Oolka · IIT Roorkee
      </div>

      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
        Hi, I'm{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]">
          {profile.name}
        </span>
      </h1>

      <h2 className="text-xl md:text-2xl font-light text-[var(--text-muted)] max-w-2xl leading-relaxed">
        I build <Hl>AI systems that remember</Hl>, <Hl>pipelines that don't break</Hl>, and{' '}
        <Hl>models chosen by benchmarks</Hl>, not guesswork.
      </h2>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {profile.location}</span>
        <span className="inline-flex items-center gap-1.5"><Layers size={15} /> {profile.tagline}</span>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)] hover:opacity-90 transition-opacity">
          View my work <ArrowRight size={18} />
        </a>
        <SocialButton href={profile.github} icon={<Github size={18} />} label="GitHub" />
        <SocialButton href={profile.linkedin} icon={<Linkedin size={18} />} label="LinkedIn" />
        <SocialButton href={`mailto:${profile.email}`} icon={<Mail size={18} />} label="Email" />
      </div>
    </motion.div>

    {/* Currently building card */}
    <motion.a
      href="#now"
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
      className="relative block rounded-2xl p-[1px] bg-gradient-to-br from-[var(--accent)] via-transparent to-[var(--accent-grad)] group"
    >
      <div className="rounded-2xl p-6 bg-[var(--bg-main-a95)] backdrop-blur-xl h-full">
        <div className="flex items-center justify-between mb-5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <span className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)]">now.yaml</span>
        </div>
        <pre className="font-mono text-[13px] leading-6 whitespace-pre-wrap text-[var(--text-muted)]">
<span className="text-[var(--accent)]">currently_building</span>:{'\n'}
{'  '}<span className="text-[var(--accent-grad)]">focus</span>: <span className="text-[var(--text-main)]">"AI architecture"</span>{'\n'}
{'  '}<span className="text-[var(--accent-grad)]">areas</span>:{'\n'}
{'    '}- <span className="text-[var(--text-main)]">agent memory layers</span>{'\n'}
{'    '}- <span className="text-[var(--text-main)]">retrieval + reranking</span>{'\n'}
{'    '}- <span className="text-[var(--text-main)]">evaluation harnesses</span>{'\n'}
{'  '}<span className="text-[var(--accent-grad)]">metrics</span>: [<span className="text-[var(--text-main)]">nDCG@10, recall, abstention, p95</span>]{'\n'}
{'  '}<span className="text-[var(--accent-grad)]">rule</span>: <span className="text-[var(--text-main)]">"benchmark first, then choose"</span>
        </pre>
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-[var(--accent)] group-hover:gap-2.5 transition-all">
          See what I'm working on <ArrowRight size={15} />
        </div>
      </div>
    </motion.a>
  </header>
);

const Hl = ({ children }) => <span className="text-[var(--text-main)] font-medium">{children}</span>;

// ─────────────────────────── QUOTE ───────────────────────────
const QuoteBand = () => (
  <motion.section {...reveal} className="relative my-8 rounded-3xl p-8 md:p-12 bg-[var(--glass-bg)] border border-[var(--glass-border)] overflow-hidden">
    <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[var(--accent)] to-[var(--accent-grad)]" />
    <Quote size={44} className="text-[var(--accent)] opacity-40 mb-4" />
    <blockquote className="text-2xl md:text-4xl font-semibold tracking-tight leading-snug">
      “{quote.text}”
    </blockquote>
    <div className="mt-5 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-[var(--text-muted)]">
      <span className="font-medium text-[var(--accent)]">— {quote.author}</span>
      <span className="hidden md:inline opacity-40">|</span>
      <span className="italic">{quote.note}</span>
    </div>
  </motion.section>
);

// ─────────────────────────── ABOUT ───────────────────────────
const About = () => (
  <Section id="about" icon={<Sparkles size={22} />} eyebrow="About me" title="Engineer first, model-picker second">
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8">
      <motion.div {...reveal} className="space-y-5 text-lg leading-relaxed text-[var(--text-muted)]">
        <p>{profile.intro}</p>
        <p>
          At <Hl>Oolka</Hl> I've shipped a Google Sheets → data warehouse product end to end, a GPU embeddings API, and the
          benchmarks that decided which models go to production. Before that, at <Hl>HelloAgentic AI</Hl>, I built
          multi-agent pipelines and a model router that cut LLM costs by about 30%.
        </p>
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
          <GraduationCap size={22} className="text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">{education.school}</div>
            <div className="text-sm">{education.degree} · {education.period}</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            {...reveal}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="p-5 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent)] transition-colors"
          >
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]">
              {s.value}
            </div>
            <div className="mt-1 text-xs leading-snug text-[var(--text-muted)]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);

// ─────────────────────────── NOW ───────────────────────────
const Now = () => (
  <Section id="now" icon={<Rocket size={22} />} eyebrow="Currently working on" title={currentlyBuilding.title}>
    <motion.p {...reveal} className="text-lg text-[var(--text-muted)] max-w-3xl -mt-4 mb-10">
      {currentlyBuilding.summary}
    </motion.p>
    <div className="grid md:grid-cols-3 gap-5">
      {currentlyBuilding.items.map((item, i) => {
        const Icon = [Brain, Gauge, Server][i % 3];
        return (
          <motion.div
            key={item.label}
            {...reveal}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative p-6 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] overflow-hidden group hover:border-[var(--accent)] transition-colors"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent-grad)] opacity-10 group-hover:opacity-20 blur-2xl transition-opacity" />
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-[var(--accent)] to-[var(--accent-grad)] text-white mb-4">
              <Icon size={22} />
            </div>
            <h4 className="font-semibold text-lg mb-2">{item.label}</h4>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.text}</p>
          </motion.div>
        );
      })}
    </div>
  </Section>
);

// ─────────────────────────── EXPERIENCE ───────────────────────────
const Experience = () => (
  <Section id="experience" icon={<Briefcase size={22} />} eyebrow="Experience" title="Where I've worked">
    <div className="relative">
      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent-grad)] to-transparent" />
      <div className="space-y-12">
        {experience.map((job) => (
          <motion.div key={job.company} {...reveal} className="relative pl-10">
            <span className="absolute left-0 top-1.5 w-[23px] h-[23px] rounded-full border-4 border-[var(--bg-main)] bg-gradient-to-br from-[var(--accent)] to-[var(--accent-grad)]" />
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 className="text-2xl font-bold">
                {job.role} <span className="text-[var(--accent)]">@ {job.company}</span>
              </h3>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                {job.current && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/15 text-green-500 border border-green-500/30">Current</span>
                )}
                {job.period} · {job.location}
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              {job.projects.map((p) => (
                <div key={p.name} className="p-6 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-a60)] transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h4 className="font-semibold text-lg">{p.name}</h4>
                    {p.period && <span className="text-xs font-mono text-[var(--text-muted)]">{p.period}</span>}
                  </div>
                  <ul className="space-y-2.5">
                    {p.points.map((pt, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[var(--text-muted)]">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <TagList tags={p.tags} className="mt-4" />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);

// ─────────────────────────── PROJECTS ───────────────────────────
const Projects = () => {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <Section id="projects" icon={<Code size={22} />} eyebrow="Projects" title="Things I've built">
      <div className="flex flex-wrap gap-2 mb-8 -mt-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              filter === c
                ? 'text-white border-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]'
                : 'text-[var(--text-muted)] border-[var(--glass-border)] bg-[var(--glass-bg)] hover:text-[var(--text-main)]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="grid md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 text-center">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--accent)] hover:gap-3 transition-all font-medium">
          More on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
    </Section>
  );
};

const ProjectCard = ({ project: p }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.3 }}
    whileHover={{ y: -5 }}
    className="relative flex flex-col p-6 rounded-2xl bg-[var(--glass-bg)] backdrop-blur-md border border-[var(--glass-border)] hover:border-[var(--accent)] transition-colors group overflow-hidden"
  >
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

    <div className="flex items-start justify-between gap-4 mb-4">
      <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent-grad)]">{p.category}</span>
      {p.featured && (
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[var(--accent-a40)] text-[var(--accent)]">
          Featured
        </span>
      )}
    </div>

    <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">{p.title}</h3>
    <p className="text-sm leading-relaxed text-[var(--text-muted)] mb-4 flex-1">{p.description}</p>

    <div className="inline-flex self-start items-center gap-1.5 mb-4 px-3 py-1 rounded-lg text-xs font-semibold text-[var(--accent)] bg-[var(--accent-a10)]">
      <Gauge size={14} /> {p.metric}
    </div>

    <TagList tags={p.tags} />

    <div className="mt-5 pt-4 border-t border-[var(--glass-border)] flex gap-4 text-sm">
      <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
        <Github size={16} /> Code
      </a>
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">
          <ExternalLink size={16} /> Live demo
        </a>
      )}
    </div>
  </motion.article>
);

// ─────────────────────────── SKILLS ───────────────────────────
const Skills = () => (
  <Section id="skills" icon={<Layers size={22} />} eyebrow="Skills" title="My toolkit">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {skills.map((g, i) => {
        const Icon = skillIcons[g.icon] || Code;
        return (
          <motion.div
            key={g.group}
            {...reveal}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={`p-6 rounded-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent-a60)] transition-colors ${i === 0 ? 'lg:row-span-2' : ''}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[var(--accent-a10)] text-[var(--accent)]"><Icon size={20} /></div>
              <h4 className="font-semibold text-lg">{g.group}</h4>
            </div>
            <TagList tags={g.items} large />
          </motion.div>
        );
      })}
    </div>
  </Section>
);

// ─────────────────────────── JOURNEY ───────────────────────────
const Journey = () => (
  <Section id="journey" icon={<Lightbulb size={22} />} eyebrow="Learning journey" title="What I've learnt so far">
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10">
      <div className="relative">
        <div className="absolute left-[38px] top-3 bottom-3 w-px bg-[var(--glass-border)]" />
        <div className="space-y-6">
          {journey.map((j, i) => (
            <motion.div key={j.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.05 }} className="relative flex gap-5">
              <div className={`relative z-10 shrink-0 w-[78px] text-center text-xs font-bold py-1.5 rounded-full border ${
                j.year === 'Now'
                  ? 'text-white border-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]'
                  : 'text-[var(--accent)] border-[var(--glass-border)] bg-[var(--bg-main)]'
              }`}>
                {j.year}
              </div>
              <div>
                <div className="font-semibold">{j.title}</div>
                <div className="text-sm text-[var(--text-muted)] leading-relaxed">{j.text}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div {...reveal} className="p-6 rounded-2xl border border-[var(--accent-a30)] bg-gradient-to-br from-[var(--accent-a10)] to-[var(--accent-grad-a10)] self-start">
        <div className="flex items-center gap-2 mb-4 text-[var(--accent)] font-semibold">
          <Lightbulb size={18} /> Lessons that stuck
        </div>
        <ul className="space-y-3">
          {lessons.map((l) => {
            const [head, ...rest] = l.split(':');
            return (
              <li key={l} className="text-sm leading-relaxed text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-main)]">{head}:</span>{rest.join(':')}
              </li>
            );
          })}
        </ul>
      </motion.div>
    </div>
  </Section>
);

// ─────────────────────────── ACHIEVEMENTS ───────────────────────────
const Achievements = () => (
  <Section id="achievements" icon={<Trophy size={22} />} eyebrow="Achievements" title="Milestones">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {achievements.map((a, i) => (
        <motion.div
          key={a.title}
          {...reveal}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="p-6 rounded-2xl text-center bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--accent)] transition-colors"
        >
          <Trophy size={26} className="mx-auto mb-3 text-[var(--accent)]" />
          <div className="font-bold text-lg">{a.title}</div>
          <div className="text-sm text-[var(--text-muted)] mt-1">{a.detail}</div>
        </motion.div>
      ))}
    </div>
  </Section>
);

// ─────────────────────────── CONTACT ───────────────────────────
const Contact = () => (
  <section id="contact" className="py-24">
    <motion.div {...reveal} className="relative rounded-3xl p-10 md:p-16 text-center overflow-hidden border border-[var(--glass-border)] bg-[var(--glass-bg)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-a15)] via-transparent to-[var(--accent-grad-a15)] pointer-events-none" />
      <div className="relative">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Let's build something{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)]">measurable</span>.
        </h2>
        <p className="text-lg text-[var(--text-muted)] max-w-xl mx-auto mb-8">
          Happy to talk about RAG, AI memory, retrieval evals, LLM inference or data pipelines.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-grad)] hover:opacity-90 transition-opacity">
            <Mail size={18} /> {profile.email}
          </a>
          <SocialButton href={profile.linkedin} icon={<Linkedin size={18} />} label="LinkedIn" />
          <SocialButton href={profile.github} icon={<Github size={18} />} label="GitHub" />
        </div>
      </div>
    </motion.div>
  </section>
);

// ─────────────────────────── SHARED ───────────────────────────
const Section = ({ id, icon, eyebrow, title, children }) => (
  <section id={id} className="py-20 scroll-mt-16">
    <motion.div {...reveal} className="mb-10">
      <div className="flex items-center gap-2 text-[var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] mb-3">
        {icon} {eyebrow}
      </div>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
    </motion.div>
    {children}
  </section>
);

const SocialButton = ({ href, icon, label }) => (
  <a
    href={href}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent)] transition-colors"
  >
    {icon} {label}
  </a>
);

const TagList = ({ tags, className = '', large = false }) => (
  <div className={`flex flex-wrap gap-2 ${className}`}>
    {tags.map((tag) => (
      <span
        key={tag}
        className={`${large ? 'px-3 py-1.5 text-[13px]' : 'px-2.5 py-1 text-xs'} font-medium rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text-muted)]`}
      >
        {tag}
      </span>
    ))}
  </div>
);

export default App;
