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
      title: 'Database Architecture & Information Retrieval',
      description:
        'Designing relational, document, and indexed storage systems that guarantee data integrity, fast querying, and standards-compliant cataloging.',
    },
    {
      icon: LayoutGrid,
      title: 'Systems Analysis & Design',
      description:
        'Transforming human institutional problems into structured software architectures through UML modeling, data flow diagrams, and iterative user testing.',
    },
    {
      icon: Globe,
      title: 'Modern Full-Stack Web Development',
      description:
        'Crafting accessible, high-performance web applications using React, TypeScript, Node.js, and modern styling libraries tailored for responsive devices.',
    },
    {
      icon: BrainCircuit,
      title: 'Data Science & Applied Analytics',
      description:
        'Extracting meaningful patterns from unstructured datasets using Python, Pandas, and exploratory data mining to inform evidence-based decisions.',
    },
  ];

  return (
    <section id="about" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-2xl space-y-2 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
            Academic Foundation & Vision
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Information Science as an Engine for Real-World Problem Solving
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Bridging theoretical computing, information governance, and software engineering at Haramaya University.
          </p>
        </div>

        {/* Narrative & Quote Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-7 space-y-4 text-zinc-300 text-sm leading-relaxed">
            <p>
              Information Science sits at the vital intersection of human knowledge, data structures, and computational technologies. As a student at <strong className="text-white">Haramaya University</strong>, my studies are driven by a simple question: <em className="text-zinc-200">How can we design information ecosystems that empower everyday people and local institutions?</em>
            </p>
            <p>
              Throughout my coursework and independent research, I focus on building software that solves concrete friction points in Ethiopia—from digitized academic repositories that prevent research loss to offline-capable advisory portals for agricultural communities across Harar and Dire Dawa.
            </p>
            <p>
              I take pride in writing readable, maintainable TypeScript and Python, constructing normalized SQL schemas with rigorous integrity constraints, and collaborating with peers to nurture a thriving developer culture on campus.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-4 shadow-md shadow-pink-950/10">
              <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                Academic Philosophy
              </span>
              <blockquote className="text-base font-medium text-zinc-200 italic leading-snug">
                “Data is only as valuable as the human decisions it enables. Effective information architecture organizes complexity so innovation can emerge.”
              </blockquote>
              <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-xs text-zinc-400">
                <span>Kalkidan Digafe</span>
                <span>Haramaya University, 2026</span>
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
