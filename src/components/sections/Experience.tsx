import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export const Experience: React.FC = () => {
  const { t } = useLanguage();
  const { experience } = t.data;

  return (
    <section id="experience" className="section-v">
      <div className="container-v">
        <SectionHeader number={t.experience.number} title={t.experience.title} />

        <ol className="grid gap-5">
          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.period}`} as="li" delay={index * 100}>
              <article className="glass-card glass-card-hover grid gap-6 p-7 md:grid-cols-[14rem_1fr] md:gap-10 md:p-9">
                <div>
                  <p className="label-v">{item.period}</p>
                  <p className="mt-3 text-sm text-text-subtle">{item.role}</p>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{item.company}</h3>
                  <p className="mt-3 leading-8 text-text-muted">{item.description}</p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-6 grid gap-3 md:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-6 text-slate-200">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
