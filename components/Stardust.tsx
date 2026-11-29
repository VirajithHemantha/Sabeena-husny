"use client";

import { useEffect, useRef } from "react";

// Galaxy-under-the-sea backdrop: twinkling stars, pearly bubbles drifting upwards
// and the odd shooting star. Bubbles hurry a little while the guest scrolls.

type Star = { x: number; y: number; r: number; phase: number; speed: number; hue: number };
type Bubble = { x: number; y: number; r: number; rise: number; sway: number; phase: number };
type Shot = { x: number; y: number; vx: number; vy: number; life: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function Stardust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0;
    let stars: Star[] = [], bubbles: Bubble[] = [];
    let shot: Shot | null = null;
    let boost = 0, lastY = window.scrollY, frame = 0, last = performance.now();

    const makeBubble = (anywhere: boolean): Bubble => ({
      x: rand(0, w),
      y: anywhere ? rand(0, h) : h + rand(10, 60),
      r: rand(2, 7),
      rise: rand(14, 34),
      sway: rand(8, 22),
      phase: rand(0, Math.PI * 2),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = w < 600;
      stars = Array.from({ length: small ? 70 : 130 }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(0.4, 1.6), phase: rand(0, Math.PI * 2), speed: rand(0.8, 2.4), hue: rand(250, 300),
      }));
      bubbles = Array.from({ length: small ? 14 : 22 }, () => makeBubble(true));
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      boost *= 0.92;
      ctx.clearRect(0, 0, w, h);

      // stars
      for (const s of stars) {
        s.phase += dt * s.speed;
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `hsla(${s.hue}, 90%, 90%, ${a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.r > 1.3) {
          ctx.strokeStyle = `hsla(${s.hue}, 90%, 92%, ${a * 0.45})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 4, s.y); ctx.lineTo(s.x + s.r * 4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 4); ctx.lineTo(s.x, s.y + s.r * 4);
          ctx.stroke();
        }
      }

      // bubbles
      for (const b of bubbles) {
        b.y -= (b.rise + boost * 2) * dt;
        b.phase += dt * 1.2;
        if (b.y < -20) Object.assign(b, makeBubble(false));
        const x = b.x + Math.sin(b.phase) * b.sway;
        const g = ctx.createRadialGradient(x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, x, b.y, b.r);
        g.addColorStop(0, "rgba(255,255,255,0.55)");
        g.addColorStop(0.6, "rgba(196,170,255,0.12)");
        g.addColorStop(1, "rgba(196,170,255,0.38)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      }

      // shooting star
      if (!shot && Math.random() < dt * 0.12) {
        shot = { x: rand(w * 0.2, w), y: rand(0, h * 0.4), vx: -rand(380, 520), vy: rand(140, 220), life: 1 };
      }
      if (shot) {
        shot.x += shot.vx * dt; shot.y += shot.vy * dt; shot.life -= dt * 1.1;
        const tail = ctx.createLinearGradient(shot.x, shot.y, shot.x - shot.vx * 0.18, shot.y - shot.vy * 0.18);
        tail.addColorStop(0, `rgba(255,246,220,${Math.max(0, shot.life)})`);
        tail.addColorStop(1, "rgba(200,170,255,0)");
        ctx.strokeStyle = tail; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(shot.x, shot.y); ctx.lineTo(shot.x - shot.vx * 0.18, shot.y - shot.vy * 0.18); ctx.stroke();
        if (shot.life <= 0) shot = null;
      }

      frame = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(30, boost + Math.abs(y - lastY) * 0.06);
      lastY = y;
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !calm) { last = performance.now(); frame = requestAnimationFrame(draw); }
    };

    resize();
    if (calm) { draw(performance.now()); cancelAnimationFrame(frame); }
    else frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
