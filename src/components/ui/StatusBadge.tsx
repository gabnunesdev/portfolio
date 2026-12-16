import React from 'react';

type Tone = 'cyan' | 'violet' | 'blue' | 'fuchsia';

const toneStyles: Record<Tone, { text: string; dot: string; extra: string }> = {
  cyan: { text: 'text-cyan-200', dot: 'bg-cyan-400', extra: '' },
  violet: { text: 'text-violet-200', dot: 'bg-violet-400', extra: '' },
  blue: {
    text: 'text-blue-200',
    dot: 'bg-blue-400',
    extra: 'border-blue-400/40 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.3)]',
  },
  fuchsia: { text: 'text-fuchsia-200', dot: 'bg-fuchsia-500', extra: 'border-fuchsia-500/30 bg-fuchsia-500/[0.08]' },
};

interface StatusBadgeProps {
  children: React.ReactNode;
  tone?: Tone;
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ children, tone = 'violet', pulse = true, className = '' }) => {
  const style = toneStyles[tone];

  return (
    <span className={`badge ${style.text} ${style.extra} ${className}`}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {pulse && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${style.dot}`} />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${style.dot}`} />
      </span>
      {children}
    </span>
  );
};
