// Tiny client-side BM25 so visitors can "query" the portfolio, with abstention below a score threshold.
import {
  profile, currentlyBuilding, experience, projects, skills, journey, lessons, achievements, education,
} from '../data';

const STOP = new Set(
  'a an the and or of to in on for with is are was were i my me you your what how do does did at by from as it its this that be have has which who he him his she her they them can about tell show any some me'.split(' ')
);

export const tokenize = (s) =>
  s.toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9.+#@]+/g, ' ')
    .split(' ')
    .map((w) => w.replace(/^[.]+|[.]+$/g, ''))
    .filter((w) => w && !STOP.has(w));

export function buildDocs() {
  const docs = [];
  currentlyBuilding.items.forEach((it) =>
    docs.push({
      title: it.label, kind: 'Now', section: 'now', snippet: it.text,
      text: `currently working on now building ${currentlyBuilding.title} ${currentlyBuilding.summary} ${it.text}`,
    })
  );
  experience.forEach((j) =>
    j.projects.forEach((p) =>
      docs.push({
        title: p.name, kind: j.company, section: 'experience', snippet: p.points[0],
        text: `${j.role} ${j.company} ${j.period} experience work job intern ${p.points.join(' ')} ${p.tags.join(' ')}`,
      })
    )
  );
  projects.forEach((p) =>
    docs.push({
      title: p.title, kind: 'Project', section: 'projects', snippet: p.description,
      text: `project built ${p.category} ${p.description} ${p.metric} ${p.tags.join(' ')}`,
    })
  );
  skills.forEach((s) =>
    docs.push({
      title: s.group, kind: 'Stack', section: 'skills', snippet: s.items.join(' · '),
      text: `skills stack tools tech languages ${s.items.join(' ')}`,
    })
  );
  journey.forEach((j) =>
    docs.push({
      title: `${j.year} · ${j.title}`, kind: 'Journey', section: 'journey', snippet: j.text,
      text: `learnt learning journey ${j.year} ${j.title} ${j.text}`,
    })
  );
  lessons.forEach((l) =>
    docs.push({ title: l.split(':')[0], kind: 'Lesson', section: 'journey', snippet: l, text: `lesson learnt ${l}` })
  );
  docs.push({
    title: 'Achievements', kind: 'Awards', section: 'achievements',
    snippet: achievements.map((a) => `${a.title}: ${a.detail}`).join(' · '),
    text: `achievements awards rank competitive programming ${achievements.map((a) => `${a.title} ${a.detail}`).join(' ')}`,
  });
  docs.push({
    title: education.school, kind: 'Education', section: 'about', snippet: `${education.degree} · ${education.period}`,
    text: `education college university degree btech iit roorkee ${education.degree} ${education.period}`,
  });
  docs.push({
    title: 'Get in touch', kind: 'Contact', section: 'contact', snippet: `${profile.email} · LinkedIn · GitHub`,
    text: `contact email hire reach message talk linkedin github ${profile.email}`,
  });
  return docs;
}

export function buildIndex(docs) {
  const toks = docs.map((d) => tokenize(`${d.title} ${d.title} ${d.text}`));
  const N = docs.length;
  const avg = toks.reduce((a, t) => a + t.length, 0) / N;
  const df = new Map();
  toks.forEach((t) => new Set(t).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
  const tfs = toks.map((t) => {
    const m = new Map();
    t.forEach((w) => m.set(w, (m.get(w) || 0) + 1));
    return m;
  });
  return { docs, toks, tfs, df, N, avg, vocab: [...df.keys()] };
}

// Expands each query token to itself plus vocabulary words it prefixes (so "airfl" finds "airflow").
function expand(idx, qt) {
  const out = [];
  for (const w of qt) {
    if (idx.df.has(w)) out.push([w, 1]);
    if (w.length >= 3) {
      idx.vocab.forEach((v) => { if (v !== w && v.startsWith(w)) out.push([v, 0.7]); });
    }
  }
  return out;
}

export function search(idx, query, k = 6) {
  const terms = expand(idx, [...new Set(tokenize(query))]);
  const k1 = 1.5, b = 0.75;
  return idx.docs
    .map((doc, i) => {
      let score = 0;
      const len = idx.toks[i].length;
      for (const [w, weight] of terms) {
        const f = idx.tfs[i].get(w);
        if (!f) continue;
        const n = idx.df.get(w);
        const idf = Math.log(1 + (idx.N - n + 0.5) / (n + 0.5));
        score += weight * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * len) / idx.avg)));
      }
      return { doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k);
}

export const ABSTAIN_BELOW = 1.6;
