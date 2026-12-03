import { useEffect, useRef } from 'react';

// A drifting 2-D "embedding space". The cursor is the query vector; its k nearest neighbours light up.
const CLUSTERS = [
  { name: 'retrieval', words: ['RAG', 'BM25', 'reranker', 'nDCG@10', 'Chroma', 'embeddings'] },
  { name: 'inference', words: ['llama.cpp', 'GGUF', 'Q4_K_M', 'p95', 'tok/s'] },
  { name: 'agents', words: ['planner', 'voice agent', 'router', 'LangGraph', 'Pipecat'] },
  { name: 'data', words: ['Airflow', 'Redshift', 'PostgreSQL', 'ETL', 'Flyway'] },
  { name: 'backend', words: ['Spring Boot', 'FastAPI', 'Kafka', 'OAuth 2.0', 'RBAC'] },
  { name: 'cloud', words: ['EC2', 'Docker', 'nginx', 'systemd'] },
];
const K = 7;

export default function EmbeddingField({ accent }) {
  const canvasRef = useRef(null);
  const accRef = useRef(accent);
  useEffect(() => { accRef.current = accent; }, [accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, pts = [], centres = [], raf = 0, visible = true;
    const t0 = performance.now();
    const mouse = { x: 0, y: 0, active: false };
    const q = { x: 0, y: 0 };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = W < 700;
      const per = mobile ? 12 : 26;
      pts = [];
      centres = [];
      CLUSTERS.forEach((c, ci) => {
        const col = ci % 3, row = Math.floor(ci / 3);
        const cx = W * (mobile ? 0.2 + 0.3 * col : 0.2 + 0.3 * col) + (Math.random() - 0.5) * W * 0.06;
        const cy = H * (row === 0 ? 0.2 : 0.47) + (Math.random() - 0.5) * H * 0.06;
        centres.push({ x: cx, y: cy, name: c.name });
        const spread = Math.min(W, H) * (mobile ? 0.13 : 0.15);
        for (let i = 0; i < per; i++) {
          const r = Math.pow(Math.random(), 0.75) * spread;
          const a = Math.random() * Math.PI * 2;
          pts.push({
            bx: cx + Math.cos(a) * r * 1.25, by: cy + Math.sin(a) * r * 0.85,
            ph: Math.random() * 6.28, sp: 0.25 + Math.random() * 0.6, amp: 3 + Math.random() * 9,
            label: !mobile && i < c.words.length ? c.words[i] : null,
            x: 0, y: 0, glow: 0,
          });
        }
      });
      q.x = W * 0.5; q.y = H * 0.35;
    };

    const draw = (now) => {
      const t = (now - t0) / 1000;
      const acc = accRef.current;
      ctx.clearRect(0, 0, W, H);

      const tx = mouse.active ? mouse.x : W * (0.5 + 0.3 * Math.sin(t * 0.21));
      const ty = mouse.active ? mouse.y : H * (0.34 + 0.15 * Math.sin(t * 0.33 + 1));
      q.x += (tx - q.x) * (mouse.active ? 0.18 : 0.04);
      q.y += (ty - q.y) * (mouse.active ? 0.18 : 0.04);

      for (const p of pts) {
        p.x = p.bx + Math.cos(t * p.sp + p.ph) * p.amp;
        p.y = p.by + Math.sin(t * p.sp * 0.8 + p.ph) * p.amp;
      }
      const nn = pts
        .map((p, i) => [(p.x - q.x) ** 2 + (p.y - q.y) ** 2, i])
        .sort((a, b) => a[0] - b[0])
        .slice(0, K);
      const rank = new Map(nn.map(([, i], r) => [i, r]));

      // cluster names
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(231,233,238,0.16)';
      centres.forEach((c) => ctx.fillText(`// ${c.name}`, c.x - 30, c.y - Math.min(W, H) * 0.17));

      // edges q -> neighbours
      ctx.lineWidth = 1;
      nn.forEach(([, i], r) => {
        const p = pts[i];
        ctx.globalAlpha = 0.7 * (1 - r / K) + 0.1;
        ctx.strokeStyle = acc;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // points + labels
      pts.forEach((p, i) => {
        const target = rank.has(i) ? 1 : 0;
        p.glow += (target - p.glow) * 0.12;
        const rad = 1.3 + p.glow * 2.4 + (p.label ? 0.6 : 0);
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        if (p.glow > 0.05) {
          ctx.fillStyle = acc;
          ctx.globalAlpha = 0.35 + p.glow * 0.65;
        } else {
          ctx.fillStyle = '#e7e9ee';
          ctx.globalAlpha = p.label ? 0.5 : 0.22;
        }
        ctx.fill();
        if (p.label) {
          ctx.globalAlpha = 0.28 + p.glow * 0.72;
          ctx.fillStyle = p.glow > 0.3 ? acc : '#e7e9ee';
          ctx.font = `${p.glow > 0.3 ? 600 : 400} 11px "JetBrains Mono", monospace`;
          ctx.fillText(p.label, p.x + 7, p.y + 4);
        }
      });
      ctx.globalAlpha = 1;

      // query marker
      ctx.strokeStyle = acc;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 9 + Math.sin(t * 3) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = acc;
      ctx.beginPath();
      ctx.arc(q.x, q.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(mouse.active ? `q · top-${K}` : 'q', q.x + 14, q.y - 10);
    };

    const loop = (now) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      mouse.active = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      mouse.x = x; mouse.y = y;
    };
    const onLeave = () => { mouse.active = false; };

    init();
    const ro = new ResizeObserver(() => { init(); if (reduce) draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    if (reduce) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(loop);
      window.addEventListener('mousemove', onMove);
      document.addEventListener('mouseleave', onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
