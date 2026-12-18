import React, { useState, useRef, useEffect } from 'react';
import { BackgroundTheme } from '../types/portfolio';
import { THEME_CONFIGS } from './BackgroundEffect';
import { Palette, Check, Sparkles } from 'lucide-react';

interface BackgroundThemeSelectorProps {
  currentTheme: BackgroundTheme;
  onThemeChange: (theme: BackgroundTheme) => void;
}

export const BackgroundThemeSelector: React.FC<BackgroundThemeSelectorProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeConfig = THEME_CONFIGS.find((t) => t.id === currentTheme) || THEME_CONFIGS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Change Visual Background Atmosphere"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: activeConfig.accentColor }}
        />
        <Palette className="w-3.5 h-3.5 text-slate-400" />
        <span className="hidden sm:inline text-[11px] font-medium text-slate-300">
          Background
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-800 bg-slate-950/95 p-2 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Background Atmosphere</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Themes</span>
          </div>

          <div className="py-1 space-y-1">
            {THEME_CONFIGS.map((cfg) => {
              const Icon = cfg.icon;
              const isSelected = cfg.id === currentTheme;
              return (
                <button
                  key={cfg.id}
                  onClick={() => {
                    onThemeChange(cfg.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors ${
                    isSelected
                      ? 'bg-slate-800/90 text-white'
                      : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
                  }`}
                >
                  <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border mt-0.5"
                    style={{
                      borderColor: `${cfg.accentColor}40`,
                      backgroundColor: `${cfg.accentColor}15`,
                      color: cfg.accentColor,
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-100">{cfg.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{cfg.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-2 border-t border-slate-800/80 bg-slate-900/30 rounded-b-lg">
            <p className="text-[10px] text-slate-400 text-center">
              Selected style persists across sessions & can be set in Admin CMS.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
