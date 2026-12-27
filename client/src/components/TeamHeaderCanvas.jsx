import React, { useEffect, useRef } from 'react';

/**
 * Custom 60fps looping canvas motion backdrop for the Our Team page header.
 * Renders flowing architectural light waves and interconnected advisory network nodes
 * over a deep ocean-teal canvas.
 */
export default function TeamHeaderCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 420;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Interconnected leadership & core team network nodes
    const NODE_COUNT = 34;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 420),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.6 + Math.random() * 2.2,
      isGold: i % 5 === 0
    }));

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // 1. Flowing silk-like architectural light waves
      const waves = [
        { amp: 28, freq: 0.0032, speed: 1.1, yBase: 0.42, color: 'rgba(138, 186, 78, 0.14)' },
        { amp: 36, freq: 0.0024, speed: 0.8, yBase: 0.58, color: 'rgba(53, 177, 252, 0.13)' },
        { amp: 22, freq: 0.0041, speed: 1.4, yBase: 0.72, color: 'rgba(138, 186, 78, 0.08)' }
      ];

      waves.forEach((w) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 12) {
          const y =
            height * w.yBase +
            Math.sin(x * w.freq + time * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.6 - time * w.speed * 0.7) * (w.amp * 0.5);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = w.color;
        ctx.fill();
      });

      // 2. Update & draw connected network nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            const alpha = (1 - dist / 155) * 0.28;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = n.isGold || m.isGold
              ? `rgba(171, 210, 120, ${alpha * 0.9})`
              : `rgba(125, 211, 252, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isGold ? 'rgba(171, 210, 120, 0.85)' : 'rgba(138, 186, 78, 0.8)';
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
      aria-hidden="true"
    />
  );
}
