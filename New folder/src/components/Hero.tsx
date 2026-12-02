"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data";

function useCountUp(target: number, started: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);
  return value;
}

function Stat({
  value,
  suffix,
  label,
  started,
}: {
  value: number;
  suffix: string;
  label: string;
  started: boolean;
}) {
  const n = useCountUp(value, started);
  return (
    <div className="text-center sm:text-left">
      <p className="font-display text-4xl font-bold text-amber-300 sm:text-5xl">
        {n}
        {suffix}
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{label}</p>
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  // Cinematic drifting particle field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: (Math.random() - 0.5) * 0.0001,
      a: 0.15 + Math.random() * 0.5,
      gold: Math.random() > 0.7,
    }));

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(232, 182, 76, ${p.a})`
          : `rgba(228, 228, 231, ${p.a * 0.6})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-drift absolute -top-32 left-[8%] h-[28rem] w-[28rem] rounded-full bg-amber-500/20 blur-[120px]" />
        <div className="animate-drift-slow absolute right-[-6%] top-1/3 h-[24rem] w-[24rem] rounded-full bg-orange-700/15 blur-[110px]" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-zinc-700/20 blur-[100px]" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8">
        <p
          className="rise-in text-xs font-semibold uppercase tracking-[0.35em] text-amber-300"
          style={{ "--rise-delay": "100ms" } as React.CSSProperties}
        >
          Portfolio — Karachi · Dubai
        </p>

        <h1
          className="rise-in mt-6 font-display text-[13vw] font-bold leading-[0.95] text-white sm:text-7xl lg:text-8xl"
          style={{ "--rise-delay": "250ms" } as React.CSSProperties}
        >
          Syed Ahmed
          <br />
          <span className="text-shimmer">Arsalan</span>
        </h1>

        <p
          className="rise-in mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl"
          style={{ "--rise-delay": "400ms" } as React.CSSProperties}
        >
          {profile.role} — turning complex operations into clean delivery.
          <span className="text-zinc-400">
            {" "}
            18+ years across project management, publishing, finance and
            AI-powered digital production.
          </span>
        </p>

        <div
          className="rise-in mt-10 flex flex-wrap items-center gap-4"
          style={{ "--rise-delay": "550ms" } as React.CSSProperties}
        >
          <a
            href="#contact"
            className="group rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-black transition hover:bg-amber-300"
          >
            Work With Me
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#experience"
            className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-amber-400/60 hover:text-amber-300"
          >
            View Experience
          </a>
        </div>

        <div
          ref={statsRef}
          className="rise-in mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-4"
          style={{ "--rise-delay": "700ms" } as React.CSSProperties}
        >
          {profile.stats.map((s) => (
            <Stat
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              started={statsVisible}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl justify-center pb-8">
        <a href="#about" aria-label="Scroll to about" className="flex flex-col items-center gap-2 text-zinc-500 transition hover:text-amber-300">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-zinc-700 p-1.5">
            <span className="animate-scroll-cue h-2.5 w-1 rounded-full bg-amber-400" />
          </span>
        </a>
      </div>
    </section>
  );
}
