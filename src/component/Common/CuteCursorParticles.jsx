import React, { useEffect, useRef } from 'react';

/**
 * CuteCursorParticles
 * Lightweight, battery-friendly ambient background particle canvas.
 * Pauses its rAF loop completely when off-screen or when the tab is hidden,
 * avoids per-frame gradient allocations, and caps DPR/particle counts for smooth 60 FPS scrolling.
 */

const PASTEL_PALETTE = [
  '#00f298', // Defo Mint Green
  '#10b981', // Emerald
  '#38bdf8', // Sky Cyan
  '#0ea5e9', // Deep Sky Blue
  '#c084fc', // Dreamy Lavender
  '#a855f7', // Violet
  '#f472b6', // Bubblegum Pink
  '#fbbf24', // Sun Amber Gold
  '#fb923c', // Warm Peach
];

const SHAPE_TYPES = ['star', 'bubble', 'star', 'dot', 'heart', 'star', 'ring', 'cross'];

export default function CuteCursorParticles({
  density = 'normal',
  variant = 'funnel',
  className = '',
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches;
    const isReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 800;
    const isMobileDevice = isCoarsePointer || width < 768;
    let dpr = isMobileDevice ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    const parallax = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const bgParticles = [];
    let animId = null;
    let resizeRafId = null;
    let startTimer = null;
    let isVisible = false;
    let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let lastFrameTime = 0;
    const minFrameInterval = isMobileDevice ? 1000 / 30 : 1000 / 45;

    let lastWidth = width;
    let lastHeight = height;

    const getBaseCount = () => {
      const screens = Math.max(1, Math.ceil(height / 900));
      if (isMobileDevice) {
        const perScreen = density === 'high' ? 6 : 4;
        return Math.min(16, perScreen * screens);
      }
      const perScreen = density === 'high' ? (width < 1024 ? 12 : 16) : (width < 1024 ? 10 : 12);
      return Math.min(48, perScreen * screens);
    };

    const initBgParticles = () => {
      bgParticles.length = 0;
      const baseCount = getBaseCount();
      for (let i = 0; i < baseCount; i++) {
        const type = SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
        const color = PASTEL_PALETTE[Math.floor(Math.random() * PASTEL_PALETTE.length)];
        const depth = 0.3 + Math.random() * 0.7;

        bgParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          driftX: (Math.random() - 0.5) * 0.35,
          driftY: (Math.random() - 0.5) * 0.3 - 0.12,
          size: type === 'bubble' ? 5 + Math.random() * 5 : 6 + Math.random() * 6,
          type,
          color,
          depth,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.015,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.018 + Math.random() * 0.02,
          baseAlpha: 0.45 + Math.random() * 0.4,
        });
      }
    };

    const updateSize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 800;
      const currentIsMobile = isCoarsePointer || width < 768;
      dpr = currentIsMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (Math.abs(width - lastWidth) > 80 || Math.abs(height - lastHeight) > 200 || bgParticles.length === 0) {
        lastWidth = width;
        lastHeight = height;
        initBgParticles();
      }
    };

    updateSize();

    let rectCache = null;
    const handleMouseMove = (e) => {
      if (isCoarsePointer || !isVisible) return;
      if (!rectCache) rectCache = canvas.getBoundingClientRect();
      const currentX = e.clientX - rectCache.left;
      const currentY = e.clientY - rectCache.top;

      if (
        e.clientX >= rectCache.left &&
        e.clientX <= rectCache.right &&
        e.clientY >= rectCache.top &&
        e.clientY <= rectCache.bottom
      ) {
        parallax.targetX = ((currentX / width) - 0.5) * 2;
        parallax.targetY = ((currentY / height) - 0.5) * 2;
      } else {
        parallax.targetX = 0;
        parallax.targetY = 0;
      }
    };

    const handleMouseLeave = () => {
      rectCache = null;
      parallax.targetX = 0;
      parallax.targetY = 0;
    };

    const invalidateRect = () => {
      rectCache = null;
    };

    const drawStar = (x, y, size, rotation, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.beginPath();
      const outer = size;
      const inner = size * 0.22;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const aMid = a + Math.PI / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * outer, Math.sin(a) * outer);
        else ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        ctx.quadraticCurveTo(0, 0, Math.cos(aMid) * inner, Math.sin(aMid) * inner);
      }
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.9));
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawBubble = (x, y, radius, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.85));
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = color;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.arc(-radius * 0.35, -radius * 0.35, Math.max(1, radius * 0.28), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (x, y, size, rotation, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.8));
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s * 0.8, -s * 0.5, -s * 1.4, s * 0.4, 0, s * 1.3);
      ctx.bezierCurveTo(s * 1.4, s * 0.4, s * 0.8, -s * 0.5, 0, s * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawRing = (x, y, radius, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.75));
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.restore();
    };

    const drawCross = (x, y, size, rotation, color, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.7));
      const w = size * 0.28;
      const h = size;
      ctx.beginPath();
      ctx.rect(-h / 2, -w / 2, h, w);
      ctx.rect(-w / 2, -h / 2, w, h);
      ctx.fill();
      ctx.restore();
    };

    // Fast allocation-free bokeh dot
    const drawDot = (x, y, radius, color, alpha) => {
      const clampedAlpha = Math.max(0, Math.min(1, alpha));
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = clampedAlpha * 0.3;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 2.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = clampedAlpha * 0.75;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.05, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = clampedAlpha * 0.9;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawShape = (type, x, y, size, rotation, color, alpha) => {
      switch (type) {
        case 'star':
          drawStar(x, y, size, rotation, color, alpha);
          break;
        case 'bubble':
          drawBubble(x, y, size, color, alpha);
          break;
        case 'heart':
          drawHeart(x, y, size, rotation, color, alpha);
          break;
        case 'ring':
          drawRing(x, y, size, color, alpha);
          break;
        case 'cross':
          drawCross(x, y, size, rotation, color, alpha);
          break;
        case 'dot':
        default:
          drawDot(x, y, size * 0.6, color, alpha);
          break;
      }
    };

    const stopLoop = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId || !isVisible || !isPageVisible) return;
      animId = requestAnimationFrame(render);
    };

    const render = (timestamp = 0) => {
      animId = null;
      if (!isVisible || !isPageVisible) return;

      if (timestamp - lastFrameTime < minFrameInterval) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      if (!isCoarsePointer) {
        parallax.currentX += (parallax.targetX - parallax.currentX) * 0.05;
        parallax.currentY += (parallax.targetY - parallax.currentY) * 0.05;
      }

      for (let i = 0; i < bgParticles.length; i++) {
        const p = bgParticles[i];
        p.x += p.driftX;
        p.y += p.driftY;
        p.rotation += p.rotSpeed;
        p.twinklePhase += p.twinkleSpeed;

        const pad = 30;
        if (p.x < -pad) p.x = width + pad;
        if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        if (p.y > height + pad) p.y = -pad;

        const renderX = p.x + parallax.currentX * p.depth * 18;
        const renderY = p.y + parallax.currentY * p.depth * 14;
        const twinkle = 0.45 + 0.55 * (Math.sin(p.twinklePhase) * 0.5 + 0.5);
        const alpha = p.baseAlpha * twinkle;

        drawShape(p.type, renderX, renderY, p.size, p.rotation, p.color, alpha);
      }

      if (!isReducedMotion && isVisible && isPageVisible) {
        animId = requestAnimationFrame(render);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      rectCache = null;
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        updateSize();
      });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        rectCache = null;
        if (isVisible && isPageVisible) {
          if (isReducedMotion) {
            render(performance.now());
          } else {
            startLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && isVisible && !isReducedMotion) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!isCoarsePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      window.addEventListener('scroll', invalidateRect, { passive: true });
    }

    // Defer initial check slightly so initial hydration stays snappy
    startTimer = setTimeout(() => {
      if (isVisible && isPageVisible) {
        if (isReducedMotion) render(performance.now());
        else startLoop();
      }
    }, 120);

    return () => {
      clearTimeout(startTimer);
      stopLoop();
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (!isCoarsePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('scroll', invalidateRect);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [density, variant]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />
    </div>
  );
}
