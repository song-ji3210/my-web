'use client';

import { useTypewriter } from '@/hooks/useTypewriter';

interface TypewriterTextProps {
  text: string[];
  start: boolean;
  speed?: number;
}

/**
 * 打字机逐字呈现 + 光标闪烁。
 * 首行作为打招呼高亮，其余为正文。
 */
export default function TypewriterText({ text, start, speed }: TypewriterTextProps) {
  const { lines, status } = useTypewriter(text, { start, speed });

  return (
    <div
      className="space-y-2 text-base leading-relaxed text-text-primary sm:text-lg"
      aria-label={text.join('')}
    >
      {text.map((_, i) => {
        const isTypingLine = i === lines.length - 1 && status === 'typing';
        const isCaretLine =
          isTypingLine || (status === 'done' && i === text.length - 1);

        return (
          <p key={i} className="text-justify">
            {lines[i] ?? '﻿'}
            {isCaretLine && (
              <span className="typewriter-caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-accent-cool" />
            )}
          </p>
        );
      })}
    </div>
  );
}
