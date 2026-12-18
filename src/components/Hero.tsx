import React from 'react';
import { ArrowDown, Github, Linkedin, Send, Mail, MapPin, GraduationCap, CheckCircle2, FileText, Home as HomeIcon } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface HeroProps {
  profile: ProfileData;
  repoCount?: number;
  onOpenResume: () => void;
  onExploreProjects: () => void;
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  repoCount,
  onOpenResume,
  onExploreProjects,
  onOpenContact,
}) => {
  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 border-b border-zinc-900 bg-black">
      {/* Background ambient lighting subtle pink glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-pink-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-pink-600/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Primary Home Badge & Academic Credential Line */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/40 text-pink-300 text-xs font-semibold shadow-xs">
                <HomeIcon className="w-3.5 h-3.5 text-pink-400" />
                <span>Home · Portfolio Overview</span>
              </div>
              <span className="text-zinc-600 hidden sm:inline">|</span>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-medium">
                <span className="text-pink-400 font-semibold">
                  {profile.status}
                </span>
                <span aria-hidden="true" className="text-zinc-700">·</span>
                <span className="flex items-center gap-1 text-zinc-300">
                  <GraduationCap className="w-3.5 h-3.5 text-pink-400" />
                  {profile.university}
                </span>
                <span aria-hidden="true" className="text-zinc-700">·</span>
                <span className="flex items-center gap-1 text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  {profile.location}
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
                Architecting <span className="text-pink-400">Information Systems</span> & Modern Digital Experiences.
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl">
                I am <span className="text-white font-semibold">{profile.name}</span>, an Information Science undergraduate at Haramaya University in Ethiopia. I specialize in database systems, systems analysis, and modern full-stack web engineering to turn complex data into accessible, impact-driven software.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreProjects}
                className="px-5 py-2.5 rounded-lg bg-pink-500 text-black font-bold text-sm hover:bg-pink-400 transition-colors shadow-sm shadow-pink-500/25 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>View Featured Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm font-medium hover:border-pink-500/50 hover:text-pink-300 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-pink-400" />
                <span>Curriculum Vitae</span>
              </button>

              {onOpenContact ? (
                <button
                  onClick={onOpenContact}
                  className="px-4 py-2.5 rounded-lg bg-zinc-950/60 text-zinc-300 text-sm font-medium hover:text-pink-400 hover:bg-zinc-900 border border-zinc-800/80 transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-pink-400" />
                  <span>Contact Me</span>
                </button>
              ) : (
                <a
                  href="#contact"
                  className="px-4 py-2.5 rounded-lg bg-zinc-950/60 text-zinc-300 text-sm font-medium hover:text-pink-400 hover:bg-zinc-900 border border-zinc-800/80 transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-pink-400" />
                  <span>Contact Me</span>
                </a>
              )}
            </div>

            {/* Real Social Links */}
            <div className="pt-4 border-t border-zinc-900 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="text-zinc-500 font-medium">Connect:</span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-pink-400 transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4 text-zinc-400 hover:text-pink-400" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-zinc-800">·</span>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-pink-400 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-zinc-400 hover:text-pink-400" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-zinc-800">·</span>
              <a
                href={profile.socials.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-pink-400 transition-colors"
                title="Telegram Direct"
              >
                <Send className="w-4 h-4 text-zinc-400 hover:text-pink-400" />
                <span>Telegram</span>
              </a>
              <span aria-hidden="true" className="text-zinc-800">·</span>
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center gap-1.5 hover:text-pink-400 transition-colors"
                title="Direct Email"
              >
                <Mail className="w-4 h-4 text-zinc-400 hover:text-pink-400" />
                <span>{profile.socials.email}</span>
              </a>
            </div>
          </div>

          {/* Profile Card / Highlights Panel */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 space-y-5 shadow-xl shadow-pink-950/20 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl bg-zinc-900 overflow-hidden border border-pink-500/30 shrink-0">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{profile.name}</h3>
                  <p className="text-xs text-pink-400 font-semibold">{profile.title}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{profile.department}</p>
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="space-y-3 pt-3 border-t border-zinc-850 text-xs text-zinc-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Undergraduate Scholar:</strong> Information Science curriculum with emphasis on systems architecture & data engineering.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Active Community Mentor:</strong> Haramaya University Coding Club and student tech seminars.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Ethiopian Context:</strong> Passionate about agricultural information networks and health record digital systems.
                  </span>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-850 text-center">
                <div className="p-2 rounded-lg bg-black border border-zinc-850">
                  <span className="block text-base font-bold text-white tracking-tight">B.Sc.</span>
                  <span className="text-[10px] text-zinc-400 font-mono tabular-nums">Class {profile.graduationYear}</span>
                </div>
                <div className="p-2 rounded-lg bg-black border border-pink-500/30">
                  <span className="block text-base font-bold text-pink-400 font-mono tabular-nums">
                    {repoCount ?? 0}
                  </span>
                  <span className="text-[10px] text-zinc-400">GitHub Repos</span>
                </div>
                <div className="p-2 rounded-lg bg-black border border-zinc-850">
                  <span className="block text-base font-bold text-white tracking-tight">HU</span>
                  <span className="text-[10px] text-zinc-400">Info Science</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
