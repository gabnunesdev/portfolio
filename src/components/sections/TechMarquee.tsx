import React from 'react';
import { skills } from '../../data/skills';
import { useReveal } from '../../hooks/useReveal';

const items = skills.filter((skill) => skill.category !== 'previous').map((skill) => skill.name);

const Track: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <div className="marquee-track" aria-hidden={hidden || undefined}>
    {items.map((item, index) => (
      <span key={item} className="marquee-item" style={{ animationDelay: `${Math.min(index, 8) * 130}ms` }}>
        {item}
      </span>
    ))}
  </div>
);

/** Faixa infinita com a stack: duas trilhas iguais rolando juntas, pausa no hover. */
export const TechMarquee: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.3);

  return (
    <div ref={ref} className={`relative border-y border-white/5 py-8 ${isVisible ? 'is-visible' : ''}`}>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="marquee" aria-hidden="true">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
};
