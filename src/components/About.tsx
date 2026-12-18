import React from 'react';
import { Database, LayoutGrid, BrainCircuit, Globe } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface AboutProps {
  profile: ProfileData;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const pillars = [
    {
      icon: Database,
      title: 'Information Systems',
      description:
        'Designing and modeling structured information systems that organize knowledge, streamline workflows, and support institutional decision-making.',
    },
    {
      icon: LayoutGrid,
      title: 'Data & Databases',
      description:
        'Working with relational and document databases (MySQL, PostgreSQL, MongoDB) alongside SQL and Python for reliable storage and analysis.',
    },
    {
      icon: Globe,
      title: 'Full-Stack Web Development',
      description:
        'Building responsive, maintainable web applications with HTML5, CSS3, JavaScript, React, Tailwind CSS, Node.js, Express.js, and REST APIs.',
    },
    {
      icon: BrainCircuit,
      title: 'Research & Collaboration',
      description:
        'Exploring academic research, coursework labs, and open-source collaboration using Git, GitHub, VS Code, and Linux.',
    },
  ];

  return (
    <section id="about" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-2xl space-y-2 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
            About Me & Core Focus Areas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            3rd-Year Information Science Student at Haramaya University
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Focused on Information Systems, Data &amp; Databases, Full-Stack Web Development, and Research &amp; Collaboration.
          </p>
        </div>

        {/* Narrative & Quote Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-7 space-y-4 text-zinc-300 text-sm leading-relaxed">
            <p>
              I am <strong className="text-white">{profile.name}</strong>, a 3rd-year Information Science student at <strong className="text-white">{profile.university}</strong>. My studies focus on Information Systems, Data &amp; Databases, and Full-Stack Web Development.
            </p>
            <p>
              I work across <strong className="text-zinc-200">Python, JavaScript, Java, SQL, HTML5, and CSS3</strong>, building interfaces with <strong className="text-zinc-200">React and Tailwind CSS</strong>, backend services with <strong className="text-zinc-200">Node.js, Express.js, and REST APIs</strong>, and data layers with <strong className="text-zinc-200">MySQL, PostgreSQL, and MongoDB</strong>.
            </p>
            <p>
              My upcoming projects include an <em className="text-zinc-200">Information Management System</em>, a <em className="text-zinc-200">Full-Stack Web Application</em>, <em className="text-zinc-200">Data Analysis &amp; Visualization</em>, and a <em className="text-zinc-200">Coursework &amp; Labs Archive</em>.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-4 shadow-md shadow-pink-950/10">
              <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                Profile Snapshot
              </span>
              <blockquote className="text-base font-medium text-zinc-200 italic leading-snug">
                “{profile.philosophy || 'Built with curiosity — turning information, databases, and full-stack web engineering into practical systems.'}”
              </blockquote>
              <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-xs text-zinc-400">
                <span>{profile.name}</span>
                <span>{profile.university} · 3rd Year</span>
              </div>
            </div>
          </div>
        </div>

        {/* Four Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-5 space-y-3 hover:border-pink-500/50 hover:bg-zinc-900/40 transition-all group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-pink-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
