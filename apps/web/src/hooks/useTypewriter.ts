'use client';

import { useEffect, useState } from 'react';
import { TYPEWRITER_CHAR_INTERVAL, TYPEWRITER_LINE_PAUSE } from '@/lib/constants';

export type TypewriterStatus = 'idle' | 'typing' | 'done';

interface UseTypewriterOptions {
  /** 是否开始打字（一般由 IntersectionObserver 触发） */
  start: boolean;
  /** 每个字符的间隔（毫秒） */
  speed?: number;
  /** 段落间停顿（毫秒） */
  linePause?: number;
}

interface UseTypewriterResult {
  /** 每行已打出的文本（含正在输入的行） */
  lines: string[];
  status: TypewriterStatus;
}

/**
 * 多行打字机：逐字打出 text 数组中的每一行。
 * 使用 Array.from 按「字」切分，避免 emoji 被代理对拆坏。
 */
export function useTypewriter(
  text: string[],
  { start, speed = TYPEWRITER_CHAR_INTERVAL, linePause = TYPEWRITER_LINE_PAUSE }: UseTypewriterOptions,
): UseTypewriterResult {
  const [lines, setLines] = useState<string[]>([]);
  const [status, setStatus] = useState<TypewriterStatus>('idle');

  useEffect(() => {
    if (!start || status !== 'idle') return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    setStatus('typing');

    let lineIndex = 0;
    let charIndex = 0;

    const tick = () => {
      if (cancelled) return;

      const chars = Array.from(text[lineIndex]);
      charIndex += 1;

      setLines((prev) => {
        const next = [...prev];
        next[lineIndex] = chars.slice(0, charIndex).join('');
        return next;
      });

      if (charIndex < chars.length) {
        timers.push(setTimeout(tick, speed));
      } else if (lineIndex < text.length - 1) {
        lineIndex += 1;
        charIndex = 0;
        timers.push(setTimeout(tick, linePause));
      } else {
        setStatus('done');
      }
    };

    timers.push(setTimeout(tick, speed));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [start, status, text, speed, linePause]);

  return { lines, status };
}
