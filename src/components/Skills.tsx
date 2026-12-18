import React from 'react';
import { BookOpen } from 'lucide-react';
import { SkillCategory } from '../types/portfolio';

interface SkillsProps {
  skillCategories: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ skillCategories }) => {
  const huCoursework = [
    'Database Management Systems (DBMS)',
    'Systems Analysis & Design',
    'Information Storage & Retrieval',
    'Object-Oriented Programming (OOP)',
    'Data Structures & Algorithms',
    'Web Application Engineering',
    'Human-Computer Interaction (HCI)',
    'Information Policy & Ethics',
    'Computer Networks & Protocols',
    'Operating Systems Administration',
  ];

  return (
    <section id="skills" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2 mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
            Technical & Academic Competencies
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Information Science & Engineering Matrix
          </h2>
          <p className="text-sm text-zinc-400">
            Synthesizing core computer science principles, database administration, and front-to-back software engineering.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-5 shadow-sm shadow-pink-950/10"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center justify-between">
                  <span>{group.category}</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Skills list */}
              <div className="space-y-4 pt-2">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-zinc-200">{skill.name}</span>
                        {skill.highlight && (
                          <span className="hidden sm:inline text-[11px] text-zinc-500">
                            · {skill.highlight}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-pink-400 font-semibold text-[11px] tabular-nums">{skill.level}%</span>
                    </div>

                    {/* Progress Bar in Pink */}
                    <div className="h-1.5 w-full rounded-full bg-zinc-900 overflow-hidden border border-zinc-850">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-600 via-pink-500 to-pink-400 transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Haramaya University Coursework Card */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 mb-4">
            <BookOpen className="w-5 h-5 text-pink-400" />
            <h3 className="text-base font-bold text-white">
              Haramaya University Information Science Curriculum
            </h3>
          </div>
          <p className="text-xs text-zinc-400 mb-4 max-w-3xl leading-relaxed">
            Rigorous undergraduate coursework emphasizing both computational theory and institutional information workflows.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs text-zinc-300">
            {huCoursework.map((course) => (
              <div key={course} className="flex items-center gap-2 p-2 rounded-lg bg-black border border-zinc-850">
                <span className="text-pink-400 font-mono text-xs font-bold shrink-0">›</span>
                <span className="font-medium text-zinc-200">{course}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
