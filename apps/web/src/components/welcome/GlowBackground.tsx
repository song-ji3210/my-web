'use client';

import { useEffect, useRef } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';

interface GlowBackgroundProps {
  colorWarm: string;
  colorCool: string;
}

interface Orb {
  /** 基准位置（0-1 相对坐标） */
  baseX: number;
  baseY: number;
  /** 漂移幅度 */
  driftX: number;
  driftY: number;
  /** 漂移速度 & 相位 */
  speed: number;
  phase: number;
  /** 半径（相对短边比例） */
  radius: number;
  color: string;
  alpha: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * 全屏 Canvas 流动光晕：
 * 暖金与冷色光斑在暗黑底上缓慢漂移，鼠标靠近时光斑被轻轻吸引。
 * 移动端（<768px）光斑数量减半。
 */
export default function GlowBackground({ colorWarm, colorCool }: GlowBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const mouse = { x: 0.5, y: 0.4, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const orbCount = isMobile ? 3 : 6;
    const palette = [colorWarm, colorCool];
    const orbs: Orb[] = Array.from({ length: orbCount }, (_, i) => ({
      baseX: 0.15 + 0.7 * ((i * 0.37 + 0.13) % 1),
      baseY: 0.15 + 0.7 * ((i * 0.53 + 0.29) % 1),
      driftX: 0.06 + 0.05 * ((i * 0.71) % 1),
      driftY: 0.05 + 0.06 * ((i * 0.43) % 1),
      speed: 0.00012 + 0.00008 * ((i * 0.61) % 1),
      phase: i * 1.7,
      radius: 0.28 + 0.14 * ((i * 0.29) % 1),
      color: palette[i % 2],
      alpha: 0.10 + 0.05 * ((i * 0.83) % 1),
    }));

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX / width;
      mouse.y = e.clientY / height;
      mouse.active = true;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };
    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerleave', onPointerLeave);
    }

    const render = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const shortSide = Math.min(width, height);

      for (const orb of orbs) {
        // 缓慢漂移
        let x = orb.baseX + Math.sin(t * orb.speed + orb.phase) * orb.driftX;
        let y = orb.baseY + Math.cos(t * orb.speed * 1.2 + orb.phase) * orb.driftY;

        // 鼠标靠近时轻微吸引
        if (mouse.active) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 0.35) {
            const pull = (0.35 - dist) * 0.12;
            x += dx * pull;
            y += dy * pull;
          }
        }

        const px = x * width;
        const py = y * height;
        const r = orb.radius * shortSide;
        const [cr, cg, cb] = hexToRgb(orb.color);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, r);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${orb.alpha})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      if (!isMobile) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [colorWarm, colorCool, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
