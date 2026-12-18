import React from 'react';
import { ArrowUp, Github, Linkedin, Send, Mail, ChevronRight } from 'lucide-react';
import { PageRoute, ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
  currentPage?: PageRoute;
  onNavigate?: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, currentPage, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sequencePages: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'github', label: 'GitHub' },
    { id: 'academic', label: 'Academic' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-zinc-900 bg-black py-12 text-zinc-400 text-xs">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="font-bold text-white text-sm tracking-tight">{profile.name}</span>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-800">·</span>
            <span>{profile.department}</span>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-800">·</span>
            <span className="text-zinc-300">{profile.university}, Ethiopia</span>
          </div>

          {/* Social Channels & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-900 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-900 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={profile.socials.telegram}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-900 transition-colors"
              title="Telegram"
            >
              <Send className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${profile.socials.email}`}
              className="p-2 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-900 transition-colors"
              title="Direct Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-900 transition-colors ml-2 cursor-pointer"
              title="Scroll to Top"
              aria-label="Scroll to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Page Sequence Navigation */}
        {onNavigate && (
          <div className="mt-8 pt-6 border-t border-zinc-900/80 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Page Sequence:
            </span>
            <nav className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
              {sequencePages.map((item, idx) => {
                const isActive = currentPage === item.id;
                return (
                  <React.Fragment key={item.id}>
                    <button
                      onClick={() => onNavigate(item.id)}
                      className={`px-2.5 py-1 rounded text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-pink-500/20 text-pink-300 font-semibold border border-pink-500/30'
                          : 'text-zinc-400 hover:text-pink-400 hover:bg-zinc-900'
                      }`}
                    >
                      {item.label}
                    </button>
                    {idx < sequencePages.length - 1 && (
                      <ChevronRight className="w-3 h-3 text-zinc-700 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-600">
          <p>© {new Date().getFullYear()} {profile.name}. Information Science & Software Portfolio.</p>
          <p className="mt-2 sm:mt-0">Crafted in pure Pink & Black for high-impact presence.</p>
        </div>
      </div>
    </footer>
  );
};
