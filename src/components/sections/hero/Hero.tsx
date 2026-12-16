import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { StatusBadge } from '../../ui/StatusBadge';
import { CurrentRoleCard } from './CurrentRoleCard';
import { HeroStats } from './HeroStats';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const { hero } = t;
  const { profile } = t.data;

  return (
    <section id="top" className="relative pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="pointer-events-none absolute right-[-10%] top-0 h-full w-3/5 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.12)_0%,transparent_46%)]" />

      <div className="container-v relative grid items-center gap-16 xl:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="anim-soft-in" style={{ animationDelay: '200ms' }}>
            <StatusBadge tone="cyan">{hero.badge}</StatusBadge>
          </div>
          <div className="anim-soft-in mt-8" style={{ animationDelay: '320ms' }}>
            <p className="eyebrow">{hero.eyebrow}</p>
          </div>

          <h1 className="mt-6 text-[clamp(2.6rem,7vw,var(--text-display))] font-medium uppercase leading-[0.95] tracking-tight">
            {hero.titleLines.map((line, index) => (
              <span key={line} className="block animate-line-reveal" style={{ animationDelay: `${500 + index * 180}ms` }}>
                {line}
              </span>
            ))}
            <span className="block animate-line-reveal" style={{ animationDelay: `${500 + hero.titleLines.length * 180}ms` }}>
              <span className="text-gradient">{hero.titleHighlight}</span>
            </span>
          </h1>

          <p className="anim-soft-in mt-7 max-w-2xl text-lg leading-8 text-text-soft md:leading-9" style={{ animationDelay: '1120ms' }}>
            {hero.lead}
          </p>

          <div className="anim-cta-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: '1320ms' }}>
            <a href="#projects" className="btn btn-primary">
              {hero.primary}
              <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
            </a>
            <a href={profile.resumeUrl} download className="btn btn-ghost">
              <Download size={16} aria-hidden="true" />
              {hero.resume}
            </a>
          </div>

          <div className="anim-soft-in" style={{ animationDelay: '1500ms' }}>
            <HeroStats stats={hero.stats} />
          </div>
        </div>

        <div className="anim-cta-rise" style={{ animationDelay: '900ms' }}>
          <CurrentRoleCard profile={profile} />
        </div>
      </div>
    </section>
  );
};
