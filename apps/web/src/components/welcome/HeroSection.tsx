'use client';

import { motion } from 'framer-motion';
import AnimatedTitle from './AnimatedTitle';

/**
 * 首屏容器：标题垂直方向约 40vh 位置居中，底部附向下滚动提示
 */
export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center px-6">
      <div className="mt-[26vh] md:mt-[30vh]">
        <AnimatedTitle />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-text-secondary"
      >
        <span className="text-xs tracking-widest">向下滚动</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="text-lg"
          aria-hidden
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
