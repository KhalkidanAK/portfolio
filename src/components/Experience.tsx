import React from 'react';
import { GraduationCap, Users, Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { TimelineItem } from '../types/portfolio';

interface ExperienceProps {
  timeline: TimelineItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ timeline }) => {
  const getIcon = (type: TimelineItem['type']) => {
    switch (type) {
      case 'education':
        return GraduationCap;
      case 'leadership':
        return Users;
      case 'experience':
      default:
        return Briefcase;
    }
  };

  const getTypeLabel = (type: TimelineItem['type']) => {
    switch (type) {
      case 'education':
        return 'Degree Program';
      case 'leadership':
        return 'Campus Leadership & Mentorship';
      case 'experience':
        return 'Engineering Practice';
    }
  };

  return (
    <section id="journey" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
            Academic Journey & Leadership
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Education, Mentorship & Community Impact
          </h2>
          <p className="text-sm text-zinc-400">
            Milestones and student initiatives at Haramaya University College of Computing and Informatics.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="relative border-l border-zinc-800 ml-4 sm:ml-6 space-y-10 pl-6 sm:pl-8">
          {timeline.map((item) => {
            const Icon = getIcon(item.type);
            return (
              <div key={item.id} className="relative group">
                {/* Timeline Node Point */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1 flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 border border-pink-500/40 text-pink-400 group-hover:border-pink-400 group-hover:bg-pink-500/10 transition-colors shadow-xs">
                  <Icon className="w-4 h-4" />
                </div>

                {/* Content Box */}
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-6 space-y-3 hover:border-pink-500/50 hover:bg-zinc-900/40 transition-colors shadow-sm">
                  {/* Metadata line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-medium">
                    <span className="text-pink-400 font-semibold">{getTypeLabel(item.type)}</span>
                    <span aria-hidden="true" className="text-zinc-700">·</span>
                    <span className="flex items-center gap-1 text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {item.period}
                    </span>
                    <span aria-hidden="true" className="text-zinc-700">·</span>
                    <span className="flex items-center gap-1 text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      {item.location}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-pink-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-zinc-300 mt-0.5">
                      {item.organization}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="pt-2 space-y-2 border-t border-zinc-850">
                      {item.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
