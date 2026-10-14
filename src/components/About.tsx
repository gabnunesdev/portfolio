import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { publicUrl } from '../lib/publicUrl';

export const About: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start gap-12">
          <div className="w-full md:w-1/3 relative max-w-sm mx-auto md:max-w-none">
            <div className="aspect-4/5 rounded-2xl overflow-hidden bg-surface/50 border border-white/5 relative group">
              <img
                src={publicUrl('about-pic.png')}
                alt={profile.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 blur-2xl rounded-full" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 blur-2xl rounded-full" />
          </div>

          <div className="w-full md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-8">{t.about.title}</h2>

            <dl className="grid grid-cols-2 gap-3 mb-8">
              {profile.facts.map((fact) => (
                <div
                  key={fact.value}
                  className="rounded-xl border border-white/5 bg-surface/40 p-4 hover:border-primary/30 transition-colors"
                >
                  <dt className="text-xl md:text-2xl font-bold text-primary">{fact.value}</dt>
                  <dd className="text-sm text-text/60 leading-snug mt-1">{fact.label}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-4 text-text/70 leading-relaxed text-lg">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
