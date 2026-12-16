import React, { useEffect, useRef } from 'react';

const WORD_INTERVAL = 145;
const LAST_WORD_HOLD = 520;

interface KaraokeTextProps {
  text: string;
  as?: 'h2' | 'p';
  className?: string;
}

/**
 * Efeito karaokê: as palavras acendem em roxo uma a uma e ficam brancas depois.
 * Toca quando entra na tela e reinicia quando sai.
 */
export const KaraokeText: React.FC<KaraokeTextProps> = ({ text, as = 'h2', className = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const words = text.trim().split(/\s+/);
  const Tag = as;

  useEffect(() => {
    const container = ref.current;
    if (!container || !('IntersectionObserver' in window)) return;

    const spans = Array.from(container.querySelectorAll<HTMLSpanElement>('.lyric-word'));
    let timers: number[] = [];

    const reset = () => {
      timers.forEach(window.clearTimeout);
      timers = [];
      spans.forEach((span) => span.classList.remove('is-active', 'is-past'));
    };

    const markPast = (span?: HTMLSpanElement) => span?.classList.replace('is-active', 'is-past');

    const play = () => {
      reset();
      spans.forEach((span, index) => {
        timers.push(
          window.setTimeout(() => {
            markPast(spans[index - 1]);
            span.classList.add('is-active');
            if (index === spans.length - 1) timers.push(window.setTimeout(() => markPast(span), LAST_WORD_HOLD));
          }, index * WORD_INTERVAL),
        );
      });
    };

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : reset()), { threshold: 0.45 });
    observer.observe(container);

    return () => {
      observer.disconnect();
      reset();
    };
  }, [text]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className} aria-label={text}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="lyric-word" aria-hidden="true">{word}</span>{' '}
        </React.Fragment>
      ))}
    </Tag>
  );
};
