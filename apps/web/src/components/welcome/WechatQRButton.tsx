'use client';

import { motion } from 'framer-motion';
import { wechatPublic } from '@/lib/platforms';

interface WechatQRButtonProps {
  onClick: () => void;
}

/**
 * 微信公众号胶囊按钮：点击展开二维码模态框
 */
export default function WechatQRButton({ onClick }: WechatQRButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 0 8px 2px var(--color-accent-warm-glow)',
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.97 }}
      className="mt-12 flex min-h-11 cursor-pointer items-center gap-3 rounded-full border border-border bg-bg-secondary/70 px-6 py-3 backdrop-blur-md transition-colors duration-200 hover:border-border-hover"
    >
      <span className="text-xl">📱</span>
      <div className="text-left">
        <div className="text-sm font-medium text-text-primary">{wechatPublic.name}</div>
        <div className="text-xs text-accent-warm/90">扫码关注小陈</div>
      </div>
      <span className="ml-2 rounded-full border border-accent-warm/40 px-3 py-1 text-xs text-accent-warm">
        {wechatPublic.label}
      </span>
    </motion.button>
  );
}
