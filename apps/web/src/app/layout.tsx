import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://xzzcy.com'),
  title: '中登产品经理GotoAGI | 生活养生 × 科技 AI 教程',
  description:
    '我是小陈，一个热爱生活、也痴迷科技的 UP 主。在这里分享健康养生的生活智慧，也带你探索 AI 科技的前沿玩法。',
  keywords: ['中登产品经理GotoAGI', '生活养生', 'AI 教程', '科技', 'UP 主'],
  openGraph: {
    title: '中登产品经理GotoAGI | 生活养生 × 科技 AI 教程',
    description: '分享健康养生的生活智慧，探索 AI 科技的前沿玩法。',
    url: 'https://xzzcy.com',
    siteName: '中登产品经理GotoAGI',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    locale: 'zh_CN',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08080c',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
