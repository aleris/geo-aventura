// Visual & audio effects: twinkling starfield, confetti, tiny synth sounds.
import { soundOn } from './store.js';

const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function startStars(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round((innerWidth * innerHeight) / 5000) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 1.3 + 0.2, p: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
    }));
  };
  resize();
  addEventListener('resize', resize);
  const draw = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const s of stars) {
      s.p += s.s;
      ctx.globalAlpha = 0.35 + Math.sin(s.p) * 0.3 + 0.3;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    if (!reduced()) requestAnimationFrame(draw);
  };
  draw();
}

export function confetti(n = 150) {
  if (reduced()) return;
  const c = document.getElementById('confetti');
  if (!c) return;
  const ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = ['#f472b6', '#60a5fa', '#fbbf24', '#34d399', '#a78bfa', '#fb923c'];
  const parts = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4,
    w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
    c: colors[Math.floor(Math.random() * colors.length)],
  }));
  let t = 0;
  const step = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const p of parts) {
      p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    if (++t < 180) requestAnimationFrame(step); else ctx.clearRect(0, 0, c.width, c.height);
  };
  step();
}

let actx = null;
function tone(freq, start, dur, type = 'sine', vol = 0.15) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, actx.currentTime + start);
  g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + start + dur);
  o.connect(g).connect(actx.destination);
  o.start(actx.currentTime + start); o.stop(actx.currentTime + start + dur + 0.05);
}

export function sfx(kind) {
  if (!soundOn()) return;
  try {
    actx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (kind === 'ok') { tone(660, 0, 0.12, 'triangle'); tone(880, 0.1, 0.18, 'triangle'); }
    else if (kind === 'bad') { tone(220, 0, 0.25, 'sawtooth', 0.06); }
    else if (kind === 'level') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.25, 'triangle')); }
    else tone(520, 0, 0.05, 'sine', 0.05);
  } catch { /* audio unavailable */ }
}
