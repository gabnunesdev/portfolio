import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { Reveal } from '../../ui/Reveal';
import { SectionHeader } from '../../ui/SectionHeader';

export const Process: React.FC = () => {
  const { t } = useLanguage();
  const { process } = t;

  return (
    <section id="process" className="section-v">
      <div className="container-v">
        <SectionHeader number={process.number} title={process.title} description={process.description} />

        <div className="relative">
          <div className="pointer-events-none absolute inset-x-8 top-[3.25rem] hidden h-px bg-linear-to-r from-violet-500/60 via-blue-500/40 to-transparent xl:block" aria-hidden="true" />
          <ol className="relative grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {t.data.process.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 120} className="relative">
              <div className="glass-card glass-card-hover flex h-full flex-col p-7">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-violet-400/40 bg-violet-500/15 text-sm font-semibold text-violet-200 shadow-[0_0_24px_rgba(124,58,237,0.28)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mb-6 mt-3 text-sm leading-7 text-text-muted">{step.description}</p>
                <p className="micro-v mt-auto border-t border-white/5 pt-4 text-cyan-200!">{step.duration}</p>
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
