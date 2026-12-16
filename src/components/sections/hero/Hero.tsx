import React from 'react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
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
          <StatusBadge tone="cyan">{hero.available}</StatusBadge>
          <p className="eyebrow mt-8">{hero.eyebrow}</p>

          <h1 className="mt-6 text-[clamp(2.6rem,7vw,var(--text-display))] font-medium uppercase leading-[0.95] tracking-tight">
            {hero.titleLines.map((line, index) => (
              <span key={line} className="block animate-line-reveal" style={{ animationDelay: `${index * 180}ms` }}>
                {line}
              </span>
            ))}
            <span className="block animate-line-reveal" style={{ animationDelay: `${hero.titleLines.length * 180}ms` }}>
              <span className="text-gradient">{hero.titleHighlight}</span>
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-text-soft md:leading-9">{hero.lead}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="btn btn-primary">
              {hero.primary}
              <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
            </a>
            <a href="#websites" className="btn btn-ghost">
              <span className="grid h-6 w-6 place-items-center rounded-full border border-white/5 bg-white/5" aria-hidden="true">
                <Play size={10} className="fill-white/60 text-transparent" />
              </span>
              {hero.secondary}
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-muted">
            {hero.recruiterPrompt}
            <a href="#projects" className="inline-flex items-center gap-1.5 text-violet-300 transition-colors hover:text-white">
              {hero.recruiterLink}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            <span className="text-text-faint" aria-hidden="true">·</span>
            <a href={profile.resumeUrl} download className="text-text-soft underline decoration-white/20 underline-offset-4 transition-colors hover:text-white">
              {hero.resume}
            </a>
          </p>

          <HeroStats stats={hero.stats} />
        </div>

        <CurrentRoleCard profile={profile} />
      </div>
    </section>
  );
};
