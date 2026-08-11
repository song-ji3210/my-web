'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { platforms, wechatPublic } from '@/lib/platforms';
import PlatformIcon from './PlatformIcon';
import WechatQRButton from './WechatQRButton';
import QRCodeModal from './QRCodeModal';

/**
 * 平台引流区域：图标依次弹入 + 微信公众号二维码弹窗
 */
export default function PlatformSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mb-2 text-2xl font-semibold sm:text-3xl"
      >
        🔗 找到我
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-12 h-px w-24 bg-gradient-to-r from-transparent via-text-secondary to-transparent"
      />

      {/* 平台图标：Mobile 每行 2 个，Tablet 3+2，Desktop 一行 */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
        {platforms.map((platform, index) => (
          <PlatformIcon key={platform.id} platform={platform} index={index} />
        ))}
      </div>

      <WechatQRButton onClick={() => setModalOpen(true)} />

      <QRCodeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        qrcodeSrc={wechatPublic.qrcodePath}
      />
    </section>
  );
}
