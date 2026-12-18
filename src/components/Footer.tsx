import React from 'react';
import { ArrowUp, Github, Linkedin, Send, Mail } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

        <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-600">
          <p>© {new Date().getFullYear()} {profile.name}. Information Science & Software Portfolio.</p>
          <p className="mt-2 sm:mt-0">Crafted in pure Pink & Black for high-impact presence.</p>
        </div>
      </div>
    </footer>
  );
};
