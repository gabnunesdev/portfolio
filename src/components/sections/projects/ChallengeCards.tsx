import React from 'react';
import type { ProjectChallenge } from '../../../types';

interface ChallengeCardsProps {
  title: string;
  challenges: ProjectChallenge[];
}

const tints = [
  { tint: 'rgba(59,130,246,0.06)', num: 'rgba(59,130,246,0.22)' },
  { tint: 'rgba(139,92,246,0.06)', num: 'rgba(139,92,246,0.22)' },
  { tint: 'rgba(217,70,239,0.06)', num: 'rgba(217,70,239,0.22)' },
];

export const ChallengeCards: React.FC<ChallengeCardsProps> = ({ title, challenges }) => (
  <div className="relative border-t border-white/5 px-7 pb-12 pt-10 md:px-12 md:pb-20">
    <p className="micro-v">{title}</p>
    <ul className="tilt-wrap mt-6 grid gap-5 md:grid-cols-3">
      {challenges.map((challenge, index) => {
        const colors = tints[index % tints.length];
        const number = String(index + 1).padStart(2, '0');
        return (
          <li
            key={challenge.title}
            tabIndex={0}
            className="tilt-card glass-card relative overflow-hidden p-6 outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 md:p-7"
            style={{ '--tilt-tint': colors.tint, '--tilt-num-bg': colors.num } as React.CSSProperties}
          >
            <span className="tilt-big" aria-hidden="true">{number}</span>
            <span className="tilt-num relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 font-mono text-xs text-white">
              {number}
            </span>
            <h4 className="relative mt-6 font-semibold tracking-tight">{challenge.title}</h4>
            <p className="relative mt-2 text-sm leading-7 text-text-muted">{challenge.text}</p>
          </li>
        );
      })}
    </ul>
  </div>
);
