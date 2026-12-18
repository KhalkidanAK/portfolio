import React, { useState } from 'react';
import {
  Menu,
  X,
  FileText,
  Home,
  Github,
  FolderGit2,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { PageRoute, ProfileData } from '../types/portfolio';

interface NavbarProps {
  profile: ProfileData;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  currentPage,
  onNavigate,
  onOpenResume,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageRoute; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'github', label: 'GitHub', icon: Github },
    { id: 'academic', label: 'Academic', icon: GraduationCap },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleTabClick = (pageId: PageRoute) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <button
          onClick={() => handleTabClick('home')}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/30 text-pink-400 font-bold text-sm tracking-wider group-hover:border-pink-400 group-hover:text-pink-300 transition-colors shadow-xs">
            KD
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-white group-hover:text-pink-400 transition-colors">
              {profile.name}
            </span>
            <span className="text-[11px] text-zinc-400">
              Information Science · Haramaya Univ.
            </span>
          </div>
        </button>

        {/* Desktop Independent Pages Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1 bg-zinc-950 rounded-xl border border-zinc-850">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-pink-500 text-black font-bold shadow-xs shadow-pink-500/25'
                    : 'text-zinc-300 hover:text-pink-400 hover:bg-zinc-900/60'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Resume View Button */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-pink-500/50 hover:text-pink-300 transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-pink-400" />
            <span>CV</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-zinc-400 hover:text-pink-400 hover:bg-zinc-900 cursor-pointer"
            aria-label="Toggle Page Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Page Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-zinc-900 bg-black/95 px-4 pt-3 pb-4 space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 px-3 pb-1">
            Navigate Pages
          </div>
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-pink-500 text-black font-bold shadow-xs'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-pink-400'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-zinc-900 flex items-center justify-start px-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-pink-500 hover:text-pink-300 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-pink-400" />
              <span>View Curriculum Vitae (CV)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
