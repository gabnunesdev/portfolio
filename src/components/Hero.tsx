import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { publicUrl } from '../lib/publicUrl';

const socialIcons: Record<string, React.FC<{ size?: number }>> = {
  Github,
  Linkedin,
  Mail,
};

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;
  const [firstName, ...lastName] = profile.name.split(' ');

  return (
    <section id="hero" className="pt-32 pb-20 md:pt-44 md:pb-28 relative overflow-hidden bg-grid">
      <div className="absolute inset-0 bg-background mask-[radial-gradient(ellipse_at_center,transparent_20%,black_70%)] pointer-events-none" />
      <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[900px] h-[500px] bg-primary/20 blur-[120px] rounded-full opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-text/60 text-xs font-medium tracking-wide uppercase">{t.hero.available}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4">
              <span className="block text-white">{firstName}</span>
              <span className="block bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary">
                {lastName.join(' ')}
              </span>
            </h1>

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-lg md:text-xl font-mono text-text/70 mb-6">
              <span>{profile.role}</span>
              {profile.location && (
                <span className="inline-flex items-center gap-1.5 text-sm text-text/50">
                  <MapPin size={14} aria-hidden="true" />
                  {profile.location}
                </span>
              )}
            </p>

            <p className="text-lg text-text/70 mb-6 max-w-xl leading-relaxed">
              {profile.summary}
            </p>

            <ul className="flex flex-wrap gap-2 mb-8" aria-label="Stack principal">
              {profile.stack.map((tech) => (
                <li
                  key={tech}
                  className="px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 text-primary text-sm font-medium"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#projects"
                className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
              >
                {t.hero.buttons.projects}
                <ArrowRight size={20} />
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="px-8 py-3.5 bg-white/5 border border-white/10 hover:border-primary/50 text-text hover:text-white rounded-lg font-semibold transition-all hover:bg-white/10 flex items-center justify-center gap-2"
              >
                <Download size={18} />
                {t.hero.buttons.resume}
              </a>

              <div className="flex items-center gap-3 sm:ml-2">
                {profile.socials.map((social) => {
                  const Icon = social.icon ? socialIcons[social.icon] : Mail;
                  return (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="p-3 bg-white/5 border border-white/10 rounded-lg text-text/60 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all hover:-translate-y-1"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <aside
            aria-label={profile.current.heading}
            className="relative rounded-2xl border border-white/10 bg-surface/60 backdrop-blur-sm p-6 md:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="absolute -top-px left-8 right-8 h-px bg-linear-to-r from-transparent via-primary to-transparent" />

            <div className="flex items-center gap-4 mb-6">
              <img
                src={publicUrl('about-pic.png')}
                alt={profile.name}
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-primary/50"
              />
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-secondary">
                  {profile.current.heading}
                </span>
                <h2 className="text-xl font-bold text-white leading-tight">{profile.current.company}</h2>
                <p className="text-sm text-text/60">
                  {profile.current.role} · {profile.current.period}
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              {profile.current.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-text/80">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};
