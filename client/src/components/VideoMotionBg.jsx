import React, { useEffect, useRef } from 'react';

/**
 * Custom 60fps looping video-style canvas motion backdrop inspired by rrh.com.bd.
 * Supports variants: 'aurora' | 'bokeh' | 'particles' | 'waves' | 'team' | 'footer'
 */
export default function VideoMotionBg({ variant = 'aurora', className = '' }) {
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
      width = rect && rect.width > 0 ? rect.width : window.innerWidth;
      height = rect && rect.height > 0 ? rect.height : 500;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Bokeh orbs for 'bokeh' / 'aurora'
    const orbs = Array.from({ length: 14 }, (_, i) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 600),
      r: 45 + Math.random() * 110,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25,
      hue: i % 3 === 0 ? '138, 186, 78' : i % 3 === 1 ? '53, 177, 252' : '53, 177, 252',
      alpha: 0.06 + Math.random() * 0.08
    }));

    // Network / particle nodes for 'particles' / 'team' / 'waves'
    const nodes = Array.from({ length: 36 }, (_, i) => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 600),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.5 + Math.random() * 2.2,
      isAccent: i % 4 === 0
    }));

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // 1. Soft drifting video-like bokeh light orbs
      if (variant === 'bokeh' || variant === 'aurora' || variant === 'footer') {
        orbs.forEach((o) => {
          o.x += o.vx;
          o.y += o.vy;
          if (o.x < -o.r) o.x = width + o.r;
          if (o.x > width + o.r) o.x = -o.r;
          if (o.y < -o.r) o.y = height + o.r;
          if (o.y > height + o.r) o.y = -o.r;

          const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
          grad.addColorStop(0, `rgba(${o.hue}, ${o.alpha * 1.4})`);
          grad.addColorStop(1, `rgba(${o.hue}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 2. Flowing silk-like light waves
      const waveConfigs =
        variant === 'bokeh'
          ? [
              { amp: 32, freq: 0.0028, speed: 0.9, yBase: 0.55, color: 'rgba(53, 177, 252, 0.12)' },
              { amp: 24, freq: 0.0036, speed: 1.2, yBase: 0.72, color: 'rgba(138, 186, 78, 0.11)' }
            ]
          : [
              { amp: 30, freq: 0.003, speed: 1.0, yBase: 0.45, color: 'rgba(138, 186, 78, 0.13)' },
              { amp: 38, freq: 0.0022, speed: 0.75, yBase: 0.62, color: 'rgba(53, 177, 252, 0.12)' },
              { amp: 22, freq: 0.004, speed: 1.35, yBase: 0.78, color: 'rgba(11, 108, 168, 0.22)' }
            ];

      waveConfigs.forEach((w) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 14) {
          const y =
            height * w.yBase +
            Math.sin(x * w.freq + time * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.6 - time * w.speed * 0.65) * (w.amp * 0.5);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = w.color;
        ctx.fill();
      });

      // 3. Interconnected particle constellation (for 'particles', 'team', 'waves', 'aurora')
      if (variant !== 'footer') {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 150) {
              const alpha = (1 - dist / 150) * 0.22;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle =
                n.isAccent || m.isAccent
                  ? `rgba(138, 186, 78, ${alpha})`
                  : `rgba(125, 211, 252, ${alpha * 0.85})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        nodes.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.isAccent ? 'rgba(138, 186, 78, 0.75)' : 'rgba(186, 230, 253, 0.6)';
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
