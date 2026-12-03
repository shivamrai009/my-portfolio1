import { useEffect, useRef } from 'react';

// Dot + trailing ring. Only on devices with a fine pointer; the ring grows over links and buttons.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    document.documentElement.classList.add('custom-cursor');

    const pos = { x: -100, y: -100 }, r = { x: -100, y: -100 };
    let hover = false, down = false, raf;

    const move = (e) => {
      if (pos.x === -100) { r.x = e.clientX; r.y = e.clientY; document.documentElement.classList.add('cursor-live'); }
      pos.x = e.clientX; pos.y = e.clientY;
      hover = !!e.target.closest?.('a, button, [data-hover], input');
    };
    const pressed = () => { down = true; };
    const released = () => { down = false; };
    const tick = () => {
      r.x += (pos.x - r.x) * 0.18;
      r.y += (pos.y - r.y) * 0.18;
      const s = (hover ? 1.9 : 1) * (down ? 0.8 : 1);
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      if (ring.current) {
        ring.current.style.transform = `translate(${r.x}px, ${r.y}px) translate(-50%, -50%) scale(${s})`;
        ring.current.style.opacity = hover ? '1' : '0.55';
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', pressed);
    window.addEventListener('mouseup', released);
    raf = requestAnimationFrame(tick);
    return () => {
      document.documentElement.classList.remove('custom-cursor', 'cursor-live');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', pressed);
      window.removeEventListener('mouseup', released);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot pointer-events-none fixed left-0 top-0 z-[200] w-1.5 h-1.5 rounded-full bg-acc" />
      <div ref={ring} className="cursor-ring pointer-events-none fixed left-0 top-0 z-[200] w-9 h-9 rounded-full border border-[var(--acc)] transition-[opacity] duration-200" />
    </>
  );
}
