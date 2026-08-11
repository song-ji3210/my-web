'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  qrcodeSrc: string;
}

/**
 * 微信公众号二维码模态框：
 * - Desktop：居中卡片
 * - Mobile（<sm）：底部抽屉式（Bottom Sheet）
 * - 点遮罩 / ESC / 关闭按钮 关闭
 */
export default function QRCodeModal({ isOpen, onClose, qrcodeSrc }: QRCodeModalProps) {
  // ESC 关闭 + 打开时锁定背景滚动
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="qrcode-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[8px] sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="微信公众号二维码"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-t-3xl border border-border bg-bg-secondary p-8 shadow-2xl sm:rounded-3xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-text-primary">微信公众号</h3>
                <p className="mt-1 text-sm text-text-secondary">扫码关注小陈，第一时间获取更新</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrcodeSrc}
              alt="微信公众号二维码"
              className="mx-auto w-56 rounded-xl border border-border bg-white p-2 sm:w-64"
            />

            <p className="mt-6 text-center text-xs text-text-secondary">
              微信扫一扫，或长按识别二维码
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
