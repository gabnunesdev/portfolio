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
          <div className="w-full md:w-1/3 relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface/50 border border-white/5 flex items-center justify-center relative group">
              <img
                src={publicUrl('about-pic.png')}
                alt={profile.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 blur-2xl rounded-full" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 blur-2xl rounded-full" />
          </div>

          <div className="w-full md:w-2/3">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-6">{t.about.title}</h2>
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
