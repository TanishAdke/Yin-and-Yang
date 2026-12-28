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

    const NORMAL_MS = 200;
    const SPEED_MS = 420;
    const SPEED_THRESHOLD = 35;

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

      if (points.length > 1) {
        ctx.lineCap = "round";
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const life = p1.speed > SPEED_THRESHOLD ? SPEED_MS : NORMAL_MS;
          const opacity = 1 - (now - p1.t) / life;
          if (opacity <= 0) continue;

          // Fake soft glow with a wider faint stroke instead of CPU-heavy ctx.shadowBlur
          if (p1.speed > SPEED_THRESHOLD) {
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(opacity * 0.22).toFixed(3)})`;
            ctx.lineWidth = 6 * opacity;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(opacity * 0.78).toFixed(3)})`;
            ctx.lineWidth = 2.2 * opacity;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(opacity * 0.42).toFixed(3)})`;
            ctx.lineWidth = 1.2 * opacity;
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
