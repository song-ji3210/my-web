'use client';

import { motion } from 'framer-motion';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants';

/**
 * 首屏标题：Logo + 网名渐入，副标题金色到青色流光
 */
export default function AnimatedTitle() {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative mb-6"
      >
        <div
          className="absolute inset-0 rounded-full blur-2xl"
          style={{ background: 'var(--color-accent-warm-glow)' }}
        />
        {/* Mock 占位 Logo，后续替换为真实头像 */}
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-border bg-bg-secondary text-4xl sm:h-28 sm:w-28">
          🧑‍💻
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="text-3xl font-bold tracking-wide text-text-primary sm:text-4xl md:text-5xl"
        style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
      >
        {SITE_NAME}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="mt-4 flex items-center gap-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent-warm sm:w-12" />
        <span className="text-accent-warm">✦</span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-accent-cool sm:w-12" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="shimmer-text mt-4 text-base font-medium sm:text-lg"
      >
        {SITE_TAGLINE}
      </motion.p>
    </div>
  );
}
