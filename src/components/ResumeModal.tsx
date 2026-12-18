import React from 'react';
import { X, Printer } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface ResumeModalProps {
  data: PortfolioData;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ data, onClose }) => {
  const { profile, projects, timeline } = data;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-pink-500/30 bg-black shadow-2xl shadow-pink-950/30 my-6 flex flex-col max-h-[92vh] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-850 bg-black print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-pink-400">Curriculum Vitae</span>
            <span aria-hidden="true" className="text-zinc-700">·</span>
            <span className="text-xs text-zinc-400">{profile.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-pink-500 hover:text-pink-300 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-pink-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-pink-400 hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label="Close CV modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-zinc-950 text-zinc-200 print:bg-white print:text-zinc-900 print:p-8">
          {/* Header */}
          <div className="border-b border-zinc-800 pb-6 print:border-zinc-300">
            <h1 id="resume-title" className="text-2xl sm:text-3xl font-extrabold text-white print:text-zinc-900">
              {profile.name}
            </h1>
            <p className="text-sm font-semibold text-pink-400 print:text-pink-700 mt-1">
              {profile.title} · {profile.department}
            </p>
            <p className="text-xs text-zinc-400 print:text-zinc-600 mt-1">
              {profile.university} · {profile.location}
            </p>

            {/* Contact details */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-300 print:text-zinc-700">
              <span>{profile.socials.email}</span>
              <span aria-hidden="true" className="text-zinc-700 print:text-zinc-400">·</span>
              <span>{profile.socials.github}</span>
              <span aria-hidden="true" className="text-zinc-700 print:text-zinc-400">·</span>
              <span>{profile.socials.linkedin}</span>
              <span aria-hidden="true" className="text-zinc-700 print:text-zinc-400">·</span>
              <span>Telegram: {(() => {
                const raw = (profile.socials.telegram || '').trim();
                const match = raw.match(/t\.me\/([^/?#]+)/i);
                return match?.[1] ? `@${match[1]}` : raw || '—';
              })()}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-pink-400 print:text-pink-800">
              Professional & Academic Summary
            </h2>
            <p className="text-xs leading-relaxed text-zinc-300 print:text-zinc-800">
              {profile.aboutLong}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-pink-400 print:text-pink-800">
              Higher Education
            </h2>
            {timeline
              .filter((t) => t.type === 'education')
              .map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-white print:text-zinc-900">{edu.title}</span>
                    <span className="text-zinc-400 print:text-zinc-600">{edu.period}</span>
                  </div>
                  <div className="text-xs text-pink-400 print:text-pink-700 font-medium">
                    {edu.organization} — {edu.location}
                  </div>
                  <p className="text-xs text-zinc-400 print:text-zinc-700 leading-relaxed">
                    {edu.description}
                  </p>
                  {edu.highlights && (
                    <ul className="list-disc list-inside text-[11px] text-zinc-300 print:text-zinc-800 space-y-0.5 pt-1">
                      {edu.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
          </div>

          {/* Key Engineering & Information Systems Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-pink-400 print:text-pink-800">
              Selected Technical Projects
            </h2>
            <div className="space-y-4">
              {projects.slice(0, 4).map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-white print:text-zinc-900">{proj.title}</span>
                    <span className="text-zinc-400 print:text-zinc-600">{proj.year}</span>
                  </div>
                  <p className="text-xs text-zinc-300 print:text-zinc-700 leading-relaxed">
                    {proj.summary}
                  </p>
                  <p className="text-[11px] text-zinc-400 print:text-zinc-600">
                    <strong className="text-zinc-300 print:text-zinc-800">Outcome:</strong> {proj.impact}
                  </p>
                  <p className="text-[10px] text-zinc-400 font-mono">
                    Technologies: {proj.tags.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
