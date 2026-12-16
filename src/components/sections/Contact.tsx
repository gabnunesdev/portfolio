import React from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Reveal } from '../ui/Reveal';

const socialIcons: Record<string, React.FC<{ size?: number }>> = { Github, Linkedin, Mail };

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const { contact } = t;
  const { profile } = t.data;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(contact.emailSubject)}`;
  const whatsappUrl = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`
    : undefined;

  return (
    <section id="contact" className="section-v">
      <div className="container-v">
        <Reveal>
          <div className="relative overflow-hidden rounded-5xl border border-violet-500/20 bg-[linear-gradient(135deg,#120b1c,#050505)] px-6 py-16 text-center shadow-[inset_0_0_80px_rgba(139,92,246,0.1),0_25px_50px_-12px_rgba(0,0,0,0.5)] md:px-12 md:py-24">
            <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 className="mt-6 text-[clamp(2.4rem,6vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-tight">
                {contact.titleLines[0]}
                <span className="block text-gradient">{contact.titleLines[1]}</span>
              </h2>
              <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-text-soft">{contact.text}</p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <MessageCircle size={16} aria-hidden="true" />
                    {contact.whatsapp}
                  </a>
                )}
                <a href={mailto} className={`btn ${whatsappUrl ? 'btn-accent' : 'btn-primary'}`}>
                  {contact.email}
                  <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
                </a>
                <a href={profile.resumeUrl} download className="btn btn-ghost">
                  <Download size={16} aria-hidden="true" />
                  {contact.resume}
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                {profile.socials.filter((social) => social.icon !== 'Mail').map((social) => {
                  const Icon = socialIcons[social.icon ?? 'Mail'] ?? Mail;
                  return (
                    <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="tag gap-2 transition-colors hover:border-white/25 hover:text-white">
                      <Icon size={14} />
                      {social.platform}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
