import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const iconMap: Record<string, React.FC<{ size?: number }>> = {
  Github,
  Linkedin,
  Mail,
};

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;

  return (
    <footer id="contact" className="bg-surface/50 border-t border-white/5 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-text mb-2">{profile.name}</h3>
            <p className="text-text/60 text-sm max-w-md">
              {t.footer.description}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 text-sm font-medium text-text/70 hover:text-primary transition-colors"
            >
              <Download size={18} />
              {t.footer.resume}
            </a>
            {profile.socials.map((social) => {
              const Icon = social.icon ? iconMap[social.icon] : null;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text/60 hover:text-primary transition-colors transform hover:scale-110"
                  aria-label={social.platform}
                >
                  {Icon && <Icon size={24} />}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center text-text/40 text-sm">
          <p>© {new Date().getFullYear()} Gabriel Nunes Silva. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
