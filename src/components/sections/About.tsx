import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { publicUrl } from '../../lib/publicUrl';
import { Reveal } from '../ui/Reveal';

export const About: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;

  return (
    <section id="about" className="section-v">
      <div className="container-v grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-violet-500/20 blur-[90px]" />
          <div className="gradient-border relative overflow-hidden rounded-5xl p-2">
            <img
              src={publicUrl('about-pic.png')}
              alt={profile.name}
              loading="lazy"
              className="aspect-4/5 w-full rounded-[2.5rem] object-cover object-top grayscale-[35%] transition duration-700 hover:grayscale-0"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="label-v">{t.about.number}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.15] tracking-tight md:text-5xl">{t.about.title}</h2>

          <div className="mt-8 space-y-5 text-lg leading-8 text-text-soft">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4">
            {profile.facts.map((fact) => (
              <div key={fact.value} className="glass flex flex-col rounded-3xl p-5">
                <dt className="mt-2 text-xs uppercase leading-5 tracking-label text-text-muted">{fact.label}</dt>
                <dd className="order-first text-2xl font-semibold tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};
