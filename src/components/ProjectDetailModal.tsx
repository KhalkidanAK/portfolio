import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Calendar,
  FileText,
  Code2,
  Maximize2,
} from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [imageError, setImageError] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  // Reset image error state when active project changes
  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-pink-500/30 bg-black p-5 sm:p-8 shadow-2xl shadow-pink-950/40 my-auto text-left animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-black/70 border border-zinc-800 text-zinc-400 hover:text-pink-400 hover:border-pink-500/50 hover:bg-zinc-900 transition-colors cursor-pointer"
          aria-label="Close details modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Larger Image Display */}
        <div className="relative w-full h-52 sm:h-72 md:h-80 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 mb-6 group">
          {project.imageUrl && !imageError ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} screenshot preview`}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-6 text-center">
              <Code2 className="w-12 h-12 text-pink-500/40 mb-3" />
              <div className="text-sm font-semibold text-zinc-300 font-mono">
                {project.category}
              </div>
              <div className="text-xs text-zinc-500 mt-1 max-w-md">
                {project.title}
              </div>
            </div>
          )}

          {/* Gradient Overlay & Visual Badges */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

          {/* Top-left Category & Status Tag */}
          <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
            <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-md bg-black/80 backdrop-blur-md border border-pink-500/40 text-pink-300">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wide rounded-md bg-pink-500 text-black">
                Featured Flagship
              </span>
            )}
          </div>

          {/* Bottom Overlay Info */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-zinc-300 pointer-events-none">
            <span className="flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800 text-[11px] font-mono text-zinc-400">
              <Calendar className="w-3.5 h-3.5 text-pink-400" />
              Released {project.year}
            </span>

            {project.imageUrl && !imageError && (
              <span className="hidden sm:flex items-center gap-1 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800 text-[10px] text-zinc-400">
                <Maximize2 className="w-3 h-3 text-pink-400" />
                High-Resolution Preview
              </span>
            )}
          </div>
        </div>

        {/* Title & Core Overview */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 id="modal-project-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-pink-400/90">
                {project.summary}
              </p>
            </div>

            {/* Direct Quick Links (Top) */}
            <div className="flex items-center gap-2 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-pink-500 text-black hover:bg-pink-400 transition-colors shadow-sm shadow-pink-500/25"
                  title="Open live deployment"
                >
                  <span>Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-pink-500/50 hover:text-pink-300 transition-colors"
                  title="View repository on GitHub"
                >
                  <Github className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Full Comprehensive Description */}
        <div className="mt-6 pt-5 border-t border-zinc-850 space-y-2">
          <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-pink-400" />
            Full System Description
          </h3>
          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {project.description || project.summary}
          </div>
        </div>

        {/* Detailed Breakdown: Problem, Solution, Impact */}
        <div className="mt-6 space-y-4">
          {/* Problem Statement */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-pink-400" />
              Problem & Context
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/90">
              {project.problem}
            </p>
          </div>

          {/* Architectural Solution */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-pink-400" />
              Architectural Solution
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/90">
              {project.solution}
            </p>
          </div>

          {/* Key Impact & Results */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              Measurable Impact
            </h3>
            <p className="text-xs text-zinc-200 font-medium leading-relaxed bg-pink-500/10 p-3.5 rounded-lg border border-pink-500/30">
              {project.impact}
            </p>
          </div>

          {/* Engineering Stack / Tags */}
          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Engineering Stack & Tags
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-zinc-300">
              {project.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  {idx > 0 && <span aria-hidden="true" className="text-zinc-700">·</span>}
                  <span className="font-mono text-xs text-zinc-300 bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800">
                    {tag}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Buttons Footer */}
        <div className="mt-8 pt-6 border-t border-zinc-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-zinc-500 font-mono">
            {project.liveUrl ? (
              <span className="truncate block max-w-xs sm:max-w-sm text-zinc-400">
                Live URL: <span className="text-pink-400/90 underline">{project.liveUrl}</span>
              </span>
            ) : (
              <span>Internal Campus / Research Deployment</span>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:border-pink-500/50 hover:text-pink-300 transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-400" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 text-zinc-500" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg bg-pink-500 text-black hover:bg-pink-400 transition-colors shadow-sm shadow-pink-500/25"
              >
                <span>Launch Live System</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
