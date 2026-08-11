'use client';

import { motion } from 'framer-motion';
import type { Platform, PlatformIconName } from '@/types';

const iconPaths: Record<PlatformIconName, React.ReactNode> = {
  video: (
    <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  ),
  music: (
    <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
  ),
  tv: (
    <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  ),
  book: (
    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  ),
};

interface PlatformIconProps {
  platform: Platform;
  index: number;
}

/**
 * 单个平台圆形图标：进入视口依次弹入，hover 放大 + 外发光
 */
export default function PlatformIcon({ platform, index }: PlatformIconProps) {
  const isWarm = platform.color === 'accent-warm';

  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: index * 0.1 }}
      whileHover={{
        scale: 1.08,
        transition: { duration: 0.2 },
      }}
      className="group flex min-h-11 min-w-11 flex-col items-center gap-3"
      aria-label={`${platform.name} - ${platform.label}`}
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full border border-border bg-bg-secondary/70 backdrop-blur-md transition-all duration-200 group-hover:border-border-hover sm:h-20 sm:w-20 ${
          isWarm
            ? 'group-hover:shadow-[0_0_8px_2px_var(--color-accent-warm-glow)]'
            : 'group-hover:shadow-[0_0_8px_2px_var(--color-accent-cool-glow)]'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-7 w-7 transition-colors duration-200 ${
            isWarm
              ? 'stroke-text-secondary group-hover:stroke-accent-warm'
              : 'stroke-text-secondary group-hover:stroke-accent-cool'
          }`}
        >
          {iconPaths[platform.icon]}
        </svg>
      </div>
      <div className="text-center">
        <div className="text-sm font-medium text-text-primary">{platform.name}</div>
        <div
          className={`mt-0.5 text-xs ${
            isWarm ? 'text-accent-warm/80' : 'text-accent-cool/80'
          }`}
        >
          {platform.label}
        </div>
      </div>
    </motion.a>
  );
}
