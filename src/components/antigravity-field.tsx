"use client";

import { useEffect, useRef } from "react";

interface Particle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  length: number;
  thickness: number;
  hueMix: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Antigravity-inspired interactive capsule/particle field.
 * Particles drift weightlessly, orient toward the pointer, glow subtly cyan
 * inside the cursor halo, and ripple outward on click.
 */
export function AntigravityField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const buildParticles = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clean architectural spacing so particles breathe without clutter
      const spacing = width < 640 ? 48 : 54;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      particles = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = (Math.random() - 0.5) * 14;
          const jitterY = (Math.random() - 0.5) * 14;
          const bx = offsetX + c * spacing + jitterX;
          const by = offsetY + r * spacing + jitterY;
          particles.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: Math.random() * Math.PI * 2,
            length: 4.5 + Math.random() * 4.5,
            thickness: 1.5 + Math.random() * 0.8,
            hueMix: Math.random(),
          });
        }
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active =
        mouse.targetX >= -40 &&
        mouse.targetX <= width + 40 &&
        mouse.targetY >= -40 &&
        mouse.targetY <= height + 40;
    };

    const handleLeave = () => {
      mouse.active = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    const handleDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        ripples.push({ x, y, radius: 10, alpha: 0.7 });
      }
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.14;
      mouse.y += (mouse.targetY - mouse.y) * 0.14;

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 6.5;
        rp.alpha *= 0.96;
        if (rp.alpha < 0.02 || rp.radius > Math.max(width, height)) {
          ripples.splice(i, 1);
        }
      }

      const t = time * 0.0012;
      const influenceRadius = width < 640 ? 150 : 210;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle floating antigravity drift
        const driftX = Math.sin(t + p.phase) * 3.5;
        const driftY = Math.cos(t * 0.85 + p.phase * 1.3) * 3.5;
        const anchorX = p.baseX + driftX;
        const anchorY = p.baseY + driftY;

        let forceX = (anchorX - p.x) * 0.065;
        let forceY = (anchorY - p.y) * 0.065;

        let proximity = 0;
        let angle = Math.atan2(driftY, driftX);

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius && dist > 0.1) {
            proximity = 1 - dist / influenceRadius;
            // Smooth ring-like repulsion with gentle swirl
            const repel = Math.sin(proximity * Math.PI) * 1.85;
            const nx = dx / dist;
            const ny = dy / dist;
            forceX += nx * repel;
            forceY += ny * repel;
            angle = Math.atan2(dy, dx);
          }
        }

        // Click ripple impulses
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const dx = p.x - rp.x;
          const dy = p.y - rp.y;
          const dist = Math.hypot(dx, dy);
          const ringDelta = Math.abs(dist - rp.radius);
          if (ringDelta < 46 && dist > 1) {
            const waveStrength = (1 - ringDelta / 46) * rp.alpha * 2.4;
            forceX += (dx / dist) * waveStrength;
            forceY += (dy / dist) * waveStrength;
            proximity = Math.max(proximity, (1 - ringDelta / 46) * rp.alpha);
            angle = Math.atan2(dy, dx);
          }
        }

        p.vx = (p.vx + forceX) * 0.82;
        p.vy = (p.vy + forceY) * 0.82;
        p.x += p.vx;
        p.y += p.vy;

        // Subtle capsule orientation + cyan activation inside halo
        const alpha = 0.14 + proximity * 0.72;
        const capsuleLen = p.length + proximity * 8.5;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);

        if (proximity > 0.08) {
          ctx.fillStyle =
            p.hueMix > 0.35
              ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
              : `rgba(103, 232, 249, ${(alpha * 0.9).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(148, 155, 166, ${alpha.toFixed(3)})`;
        }

        ctx.beginPath();
        const half = capsuleLen / 2;
        const rad = p.thickness / 2;
        ctx.roundRect(-half, -rad, capsuleLen, p.thickness, rad);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    buildParticles();
    renderFrame(0);

    const resizeObserver = new ResizeObserver(buildParticles);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
