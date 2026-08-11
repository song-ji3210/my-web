'use client';

import { motion } from 'framer-motion';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { INTRO_LINES } from '@/lib/constants';
import TypewriterText from './TypewriterText';

/**
 * 自我介绍区域：滚动进入视口后触发打字机
 */
export default function IntroSection() {
  const { ref, inView } = useScrollTrigger<HTMLDivElement>(0.35);

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 py-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-2xl rounded-2xl border border-border bg-bg-secondary/60 p-8 shadow-2xl backdrop-blur-md sm:p-12"
      >
        <div className="mb-6 flex items-center gap-2 text-text-secondary">
          <span className="text-xl">📖</span>
          <span className="text-sm tracking-widest">《匆匆》· 朱自清</span>
        </div>
        <TypewriterText text={INTRO_LINES} start={inView} />
      </motion.div>
    </section>
  );
}
