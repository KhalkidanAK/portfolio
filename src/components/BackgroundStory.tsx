import React from 'react';
import {
  GraduationCap,
  BookOpen,
  MapPin,
  Calendar,
  Award,
  Users,
  Compass,
  FileText,
  Sparkles,
  ExternalLink,
  Code2,
  Database,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface BackgroundStoryProps {
  profile: ProfileData;
  onOpenResume: () => void;
  onExploreProjects: () => void;
  onContact: () => void;
}

export const BackgroundStory: React.FC<BackgroundStoryProps> = ({
  profile,
  onOpenResume,
  onExploreProjects,
  onContact,
}) => {
  const academicHighlights = [
    {
      course: 'Database Management Systems (DBMS)',
      code: 'InSc-203',
      description: 'Relational algebra, normalization (3NF/BCNF), SQL query optimization, ACID compliance, and indexing.',
    },
    {
      course: 'Systems Analysis & Design',
      code: 'InSc-301',
      description: 'Requirements elicitation, UML structural/behavioral diagrams, architectural patterns, and user journey flows.',
    },
    {
      course: 'Information Storage & Retrieval',
      code: 'InSc-305',
      description: 'Inverted indexing, vector space models, boolean search queries, metadata cataloging, and digital curation.',
    },
    {
      course: 'Data Structures & Algorithms',
      code: 'CoSc-201',
      description: 'Asymptotic complexity, trees, graphs, dynamic programming, and memory-conscious algorithms in Python/C++.',
    },
    {
      course: 'Applied Data Mining & Analytics',
      code: 'InSc-312',
      description: 'Feature engineering, clustering, decision trees, and exploratory pattern extraction with Python and Pandas.',
    },
    {
      course: 'Web Architectures & Systems',
      code: 'InSc-315',
      description: 'RESTful API contracts, client-side state management, responsive UI design, accessibility, and modern deployment.',
    },
  ];

  const milestones = [
    {
      year: '2022',
      title: 'Commenced B.Sc. in Information Science',
      institution: 'Haramaya University',
      detail:
        'Began undergraduate studies at the College of Computing and Informatics, discovering a passion for systemic problem solving and software architecture.',
    },
    {
      year: '2023',
      title: 'Database & Systems Specialization',
      institution: 'Academic & Campus Labs',
      detail:
        'Engineered pilot relational schemas and clinical record software prototypes to solve manual queueing bottlenecks in campus healthcare clinics.',
    },
    {
      year: '2024',
      title: 'Community Leadership & GDG On Campus',
      institution: 'GDG Haramaya University',
      detail:
        'Joined student leadership, organized peer programming bootcamps, and presented research on Amharic text sentiment analysis for low-resource NLP.',
    },
    {
      year: '2025',
      title: 'Haramaya Scholar Hub & EthioAgri Portals',
      institution: 'Innovation & Research Seminars',
      detail:
        'Developed full-stack institutional repositories and agrarian advisory portals, connecting academic research directly with regional agricultural needs.',
    },
    {
      year: '2026',
      title: 'Capstone Completion & Professional Transition',
      institution: 'Haramaya University',
      detail:
        'Finalizing undergraduate degree in Information Science with focus on resilient software systems, data engineering, and national digital infrastructure.',
    },
  ];

  return (
    <div className="py-12 md:py-20 animate-in fade-in duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-8 sm:p-12">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                Haramaya University Scholar
              </span>
              <span>·</span>
              <span>Information Science Background</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Kalkidan Digafe’s <span className="text-emerald-400">Academic & Personal Background</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              An in-depth look at my academic education in Ethiopia, technical journey in Information Science, core philosophies, and dedication to building human-centered data systems.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Curriculum Vitae</span>
              </button>
              <button
                onClick={onExploreProjects}
                className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-medium hover:bg-slate-700 hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Explore Built Systems</span>
              </button>
              <button
                onClick={onContact}
                className="px-4 py-2.5 rounded-lg bg-slate-900/60 text-slate-400 hover:text-emerald-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Narrative & Origin Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Origin & Motivation
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                From Curiosity to Systemic Problem Solving
              </h2>
            </div>

            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>
                {profile.personalJourney ||
                  `Growing up in Ethiopia, I was always captivated by how information shapes everyday decisions—from hospital clinic lines to market commodity prices and university archives. I observed that when data is disorganized or inaccessible, everyday people lose valuable time, resources, and opportunities.`}
              </p>
              <p>
                {profile.backgroundBio ||
                  `Choosing Information Science at Haramaya University was a deliberate commitment. While computer science often concentrates on low-level computing mechanics, Information Science bridges the crucial gap between people, institutional processes, and computational architecture. It allows me to design solutions that are technically robust yet genuinely usable in resource-constrained environments.`}
              </p>
              <p>
                Throughout my university years, I have actively combined classroom theory with hands-on development. Whether working late in campus computer labs writing PostgreSQL queries, building Python scripts for Amharic text mining, or organizing study sprints with peers, my goal remains consistent: to architect technology that elevates our community.
              </p>
            </div>
          </div>

          {/* Quick Academic Profile Snapshot Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 space-y-5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Academic Credential Matrix
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Institution</span>
                  <span className="font-semibold text-white text-right">Haramaya University</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">College</span>
                  <span className="font-semibold text-white text-right">
                    College of Computing & Informatics
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Department</span>
                  <span className="font-semibold text-emerald-400 text-right">Information Science</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Degree</span>
                  <span className="font-semibold text-white text-right">B.Sc. in Information Science</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Location</span>
                  <span className="font-semibold text-slate-300 text-right">Haramaya / Harar, Ethiopia</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Expected Completion</span>
                  <span className="font-semibold text-emerald-400 text-right">Class of 2026</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-400">Current Status</span>
                  <span className="font-medium text-emerald-300 text-right">
                    Undergraduate Scholar & Researcher
                  </span>
                </div>
              </div>
            </div>

            {/* Guiding Philosophy Block */}
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-5 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Core Philosophy
              </span>
              <p className="text-xs text-slate-200 italic leading-relaxed">
                "{profile.philosophy ||
                  'Information architecture is the bridge between raw entropy and actionable human wisdom. True engineering excellence lies in simplifying complexity for real-world impact.'}"
              </p>
            </div>
          </div>
        </section>

        {/* Academic Coursework Breakdown */}
        <section className="space-y-6 pt-4 border-t border-slate-900">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Curriculum & Rigor
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Information Science Academic Pillars
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl">
              Key university coursework completed at Haramaya University delivering the theoretical and practical foundation for modern systems engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {academicHighlights.map((course, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 space-y-2 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold text-emerald-400">
                    {course.code}
                  </span>
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug">{course.course}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{course.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Chronological Milestones Timeline */}
        <section className="space-y-6 pt-4 border-t border-slate-900">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Progression
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Chronological Academic & Technical Milestones
            </h2>
          </div>

          <div className="relative border-l border-slate-800 ml-4 sm:ml-6 space-y-8 pl-6 sm:pl-8">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Node marker */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 border-2 border-emerald-500">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-400">{item.year}</span>
                    <span className="text-slate-600">·</span>
                    <span className="text-xs font-semibold text-slate-200">{item.institution}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Future Vision & Next Steps */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Future Horizons</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Vision for Technology & Growth in Ethiopia
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
            {profile.futureGoals ||
              `Looking ahead, I plan to contribute directly to the modernization of digital public infrastructure in Ethiopia. Whether by pursuing advanced graduate research in information retrieval or engineering robust software architectures for emerging African startups, I remain dedicated to using computing as a catalyst for equitable progress.`}
          </p>
        </section>
      </div>
    </div>
  );
};
