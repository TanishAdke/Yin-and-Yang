"use client";

import React, { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  t: number;
  speed: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Skip entirely on touch-only devices or reduced-motion preference
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const NORMAL_MS = 280;
    const SPEED_MS = 520;
    const SPEED_THRESHOLD = 30;

    let points: TrailPoint[] = [];
    let rafId: number | null = null;
    let dpr = 1;
    let width = 0;
    let height = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Prune expired points in place
      let writeIdx = 0;
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const life = p.speed > SPEED_THRESHOLD ? SPEED_MS : NORMAL_MS;
        if (now - p.t < life) {
          points[writeIdx++] = p;
        }
      }
      points.length = writeIdx;

      if (points.length > 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < points.length - 1; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const p2 = points[i + 1];
          const mx1 = (p0.x + p1.x) * 0.5;
          const my1 = (p0.y + p1.y) * 0.5;
          const mx2 = (p1.x + p2.x) * 0.5;
          const my2 = (p1.y + p2.y) * 0.5;

          const life = p1.speed > SPEED_THRESHOLD ? SPEED_MS : NORMAL_MS;
          const opacity = Math.max(0, 1 - (now - p1.t) / life);
          const eased = opacity * opacity;
          if (eased <= 0.01) continue;

          // Smooth quadratic curve + faint glow stroke (no CPU-heavy shadowBlur)
          if (p1.speed > SPEED_THRESHOLD) {
            ctx.beginPath();
            ctx.moveTo(mx1, my1);
            ctx.quadraticCurveTo(p1.x, p1.y, mx2, my2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(eased * 0.2).toFixed(3)})`;
            ctx.lineWidth = 6 * eased;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(mx1, my1);
            ctx.quadraticCurveTo(p1.x, p1.y, mx2, my2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(eased * 0.8).toFixed(3)})`;
            ctx.lineWidth = 2.4 * eased;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(mx1, my1);
            ctx.quadraticCurveTo(p1.x, p1.y, mx2, my2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(eased * 0.45).toFixed(3)})`;
            ctx.lineWidth = 1.4 * eased;
            ctx.stroke();
          }
        }
      }

      // Idle-sleep: stop looping once trail fades out
      if (points.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const last = points[points.length - 1];
      let speed = 0;
      if (last) {
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        speed = Math.hypot(dx, dy);
      }
      // Cap stored points for consistent O(1)-ish draw cost
      if (points.length > 64) {
        points = points.slice(-48);
      }
      points.push({ x: e.clientX, y: e.clientY, t: performance.now(), speed });
      startLoop();
    };

    const handleVisibility = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        points.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] mix-blend-difference"
    />
  );
}
