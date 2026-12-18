import React, { useEffect, useRef } from 'react';
import { BackgroundTheme } from '../types/portfolio';
import { Sparkles, Grid, Share2, Sun, Moon } from 'lucide-react';

interface BackgroundEffectProps {
  theme: BackgroundTheme;
  onThemeChange?: (theme: BackgroundTheme) => void;
  showSelector?: boolean;
}

export const THEME_CONFIGS: {
  id: BackgroundTheme;
  name: string;
  tagline: string;
  icon: React.FC<{ className?: string }>;
  accentColor: string;
}[] = [
  {
    id: 'emerald',
    name: 'Haramaya Emerald Mesh',
    tagline: 'Ambient emerald glow with architectural coordinate grid',
    icon: Sparkles,
    accentColor: '#10b981',
  },
  {
    id: 'grid',
    name: 'Systems Blueprint Grid',
    tagline: 'Precision technical grid with coordinate axis lines',
    icon: Grid,
    accentColor: '#06b6d4',
  },
  {
    id: 'constellation',
    name: 'Cyber Constellation',
    tagline: 'Network graph nodes and drifting data vertices',
    icon: Share2,
    accentColor: '#818cf8',
  },
  {
    id: 'obsidian',
    name: 'Ethiopian Warm Obsidian',
    tagline: 'Rich amber-gold radiance against deep midnight slate',
    icon: Sun,
    accentColor: '#f59e0b',
  },
  {
    id: 'minimal',
    name: 'Studio Minimal Dark',
    tagline: 'Distraction-free dark mode with subtle vignette',
    icon: Moon,
    accentColor: '#94a3b8',
  },
];

export const BackgroundEffect: React.FC<BackgroundEffectProps> = ({
  theme,
  onThemeChange,
  showSelector = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Canvas animation for constellation and subtle particle effects
  useEffect(() => {
    if (theme === 'minimal' || theme === 'grid') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = theme === 'constellation' ? 45 : 25;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    }[] = [];

    const baseColor =
      theme === 'emerald'
        ? { r: 16, g: 185, b: 129 }
        : theme === 'obsidian'
        ? { r: 245, g: 158, b: 11 }
        : { r: 129, g: 140, b: 248 };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw constellation connections if theme === 'constellation'
      if (theme === 'constellation') {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 130) {
              const lineAlpha = (1 - dist / 130) * 0.15;
              ctx.strokeStyle = `rgba(${baseColor.r}, ${baseColor.g}, ${baseColor.b}, ${lineAlpha})`;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;

        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(${baseColor.r}, ${baseColor.g}, ${baseColor.b}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700"
    >
      {/* 1. Base Dark Tone */}
      <div className="absolute inset-0 bg-slate-950" />

      {/* 2. Theme Specific Layering */}
      {theme === 'emerald' && (
        <>
          {/* Subtle architectural dot grid */}
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage: `radial-gradient(rgba(16, 185, 129, 0.4) 1px, transparent 1px)`,
              backgroundSize: '28px 28px',
            }}
          />
          {/* Ambient atmospheric glows */}
          <div className="absolute top-0 left-1/4 w-[600px] h-[450px] bg-emerald-500/10 blur-[140px] rounded-full" />
          <div className="absolute top-1/2 right-1/4 w-[500px] h-[350px] bg-teal-500/8 blur-[150px] rounded-full" />
          <div className="absolute bottom-10 left-1/3 w-[450px] h-[300px] bg-emerald-700/6 blur-[130px] rounded-full" />
        </>
      )}

      {theme === 'grid' && (
        <>
          {/* Technical blueprint grid lines */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(6, 182, 212, 0.25) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(6, 182, 212, 0.25) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
          {/* Top light glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/10 blur-[130px] rounded-full" />
          <div className="absolute top-2/3 right-10 w-[400px] h-[350px] bg-indigo-500/8 blur-[140px] rounded-full" />
        </>
      )}

      {theme === 'constellation' && (
        <>
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `radial-gradient(rgba(129, 140, 248, 0.4) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />
          <div className="absolute top-10 right-1/3 w-[550px] h-[400px] bg-indigo-500/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-20 left-1/4 w-[450px] h-[350px] bg-purple-500/8 blur-[160px] rounded-full" />
        </>
      )}

      {theme === 'obsidian' && (
        <>
          {/* Warm gold / Ethiopian sun subtle ambience */}
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage: `radial-gradient(rgba(245, 158, 11, 0.35) 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute top-0 right-1/4 w-[650px] h-[400px] bg-amber-500/10 blur-[140px] rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[350px] bg-orange-600/7 blur-[150px] rounded-full" />
          <div className="absolute bottom-10 right-1/3 w-[450px] h-[300px] bg-amber-700/6 blur-[130px] rounded-full" />
        </>
      )}

      {theme === 'minimal' && (
        <>
          {/* Super clean dark vignette */}
          <div className="absolute inset-0 bg-radial from-slate-900/40 via-slate-950 to-black opacity-80" />
        </>
      )}

      {/* HTML5 Canvas overlay for drifting particles / constellation */}
      {(theme === 'constellation' || theme === 'emerald' || theme === 'obsidian') && (
        <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
      )}

      {/* Subtle top horizontal hairline glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />
    </div>
  );
};
