import React, { useState, useMemo } from 'react';
import { ExternalLink, Github, ArrowRight, Star, Search, RotateCcw, Tag, Sparkles } from 'lucide-react';
import { Project, ProjectCategory } from '../types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsProps {
  projects: Project[];
  isLoading?: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, isLoading = false }) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  // Core type tags requested: 'Web', 'Data', 'Mobile', followed by prominent technologies
  const filterTags = useMemo(() => {
    const baseCoreTags = ['All', 'Web', 'Data', 'Mobile'];
    const otherTags = ['Information Systems', 'PostgreSQL', 'Full-Stack', 'AI / NLP', 'React', 'Python'];

    // Combine while ensuring unique
    const uniqueList: string[] = [...baseCoreTags];
    otherTags.forEach((tag) => {
      if (!uniqueList.includes(tag)) {
        uniqueList.push(tag);
      }
    });

    return uniqueList;
  }, []);

  // Helper function to check if a project matches a tag
  const projectMatchesTag = (project: Project, tag: string): boolean => {
    if (tag === 'All') return true;

    const lowerTag = tag.toLowerCase();

    // Special matching for core requested types
    if (lowerTag === 'web') {
      return (
        project.category === 'Web Development' ||
        project.tags.some((t) => t.toLowerCase().includes('web') || t.toLowerCase() === 'react' || t.toLowerCase() === 'next.js')
      );
    }

    if (lowerTag === 'data') {
      return (
        project.category === 'Data Analysis' ||
        project.tags.some((t) => t.toLowerCase().includes('data') || t.toLowerCase() === 'pandas' || t.toLowerCase().includes('nlp'))
      );
    }

    if (lowerTag === 'mobile') {
      return project.tags.some(
        (t) => t.toLowerCase().includes('mobile') || t.toLowerCase() === 'pwa' || t.toLowerCase().includes('responsive')
      );
    }

    if (lowerTag === 'ai / nlp' || lowerTag === 'nlp' || lowerTag === 'ai') {
      return project.tags.some(
        (t) => t.toLowerCase().includes('nlp') || t.toLowerCase().includes('ai') || t.toLowerCase().includes('machine learning')
      );
    }

    // Exact or substring match in tags
    return project.tags.some((t) => t.toLowerCase().includes(lowerTag) || lowerTag.includes(t.toLowerCase()));
  };

  // Calculate count for each tag
  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filterTags.forEach((tag) => {
      if (tag === 'All') {
        counts[tag] = projects.length;
      } else {
        counts[tag] = projects.filter((p) => projectMatchesTag(p, tag)).length;
      }
    });
    return counts;
  }, [projects, filterTags]);

  // Filtered projects based on tag, category, search query, and featured toggle
  const filteredProjects = useMemo(() => {
    const cleanQuery = searchQuery.toLowerCase().trim();

    return projects.filter((project) => {
      // Tag filter
      const matchesTag = projectMatchesTag(project, selectedTag);

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      // Featured filter
      const matchesFeatured = !featuredOnly || project.featured;

      // Search query filter (matches title, summary, problem, solution, or tags)
      const matchesSearch =
        !cleanQuery ||
        project.title.toLowerCase().includes(cleanQuery) ||
        project.summary.toLowerCase().includes(cleanQuery) ||
        project.tags.some((t) => t.toLowerCase().includes(cleanQuery));

      return matchesTag && matchesCategory && matchesFeatured && matchesSearch;
    });
  }, [projects, selectedTag, selectedCategory, featuredOnly, searchQuery]);

  const handleResetFilters = () => {
    setSelectedTag('All');
    setSelectedCategory('All');
    setSearchQuery('');
    setFeaturedOnly(false);
  };

  const isFilteringActive =
    selectedTag !== 'All' || selectedCategory !== 'All' || Boolean(searchQuery) || featuredOnly;

  return (
    <section id="projects" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
              Curated Systems & Projects
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Engineered Solutions for Institutional & Community Needs
            </h2>
            <p className="text-sm text-zinc-400">
              Explore software architectures, data pipelines, and systems developed at Haramaya University. Click any project card to inspect complete case studies and direct deployments.
            </p>
          </div>

          <div className="text-xs text-zinc-400 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-lg self-start md:self-end">
            Showing <strong className="text-white font-mono">{filteredProjects.length}</strong> of{' '}
            <strong className="text-white font-mono">{projects.length}</strong> total projects
          </div>
        </div>

        {/* FILTERING CONTROLS CONTAINER */}
        <div className="space-y-4 mb-8 bg-zinc-950 p-4 sm:p-5 rounded-xl border border-zinc-850 shadow-md shadow-pink-950/10">
          {/* Tag-Based Filter Row (e.g., 'Web', 'Data', 'Mobile') */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Tag className="w-3.5 h-3.5 text-pink-400" />
                Filter by Project Type & Tags:
              </span>
              {selectedTag !== 'All' && (
                <button
                  onClick={() => setSelectedTag('All')}
                  className="text-[11px] text-pink-400 hover:text-pink-300 underline cursor-pointer"
                >
                  Clear tag filter ({selectedTag})
                </button>
              )}
            </div>

            {/* Tag Buttons List */}
            <div className="flex flex-wrap items-center gap-1.5">
              {filterTags.map((tag) => {
                const count = tagCounts[tag] || 0;
                const isActive = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-pink-500 text-black font-bold shadow-xs shadow-pink-500/25 ring-1 ring-pink-400'
                        : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-pink-500/50 hover:text-pink-300 hover:bg-zinc-850'
                    }`}
                    aria-pressed={isActive}
                  >
                    <span>{tag}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-black/80 font-bold' : 'text-zinc-500'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Controls: Search & Featured Toggle & Reset */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-zinc-850">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search by keywords, algorithms, databases, tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-pink-500"
              />
            </div>

            {/* Quick Toggles & Reset */}
            <div className="flex items-center gap-4 text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none text-zinc-300 hover:text-pink-300">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="rounded border-zinc-700 text-pink-500 focus:ring-pink-500 bg-black cursor-pointer"
                />
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                  <span>Featured Flagships Only</span>
                </span>
              </label>

              {isFilteringActive && (
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-pink-400 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-12 text-center space-y-3">
            {isLoading ? (
              <p className="text-xs text-zinc-400">Loading live projects from GitHub...</p>
            ) : projects.length === 0 ? (
              <p className="text-xs text-zinc-400">No public GitHub repositories found yet.</p>
            ) : (
              <>
                <p className="text-xs text-zinc-400">
                  No projects matched your active tag filter ({selectedTag}) and search criteria.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-pink-400 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`View full details for ${project.title}`}
                onClick={() => setActiveModalProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveModalProject(project);
                  }
                }}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-zinc-950/70 overflow-hidden hover:border-pink-500/60 hover:bg-zinc-900/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-950/20 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                {/* Project Image Preview Header */}
                {project.imageUrl && (
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-black border-b border-zinc-850">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                    {/* Category overlay badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-black/85 backdrop-blur-md border border-pink-500/30 text-pink-300">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured / Year indicator */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      {project.featured && (
                        <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded bg-pink-500 text-black">
                          <Star className="w-2.5 h-2.5 fill-black" />
                          Featured
                        </span>
                      )}
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-black/85 backdrop-blur-md border border-zinc-800 text-zinc-300">
                        {project.year}
                      </span>
                    </div>

                    {/* Click prompt overlay */}
                    <div className="absolute bottom-2 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-[10px] font-medium text-pink-300 bg-black/80 px-2 py-0.5 rounded border border-pink-500/40 backdrop-blur-md">
                      <Sparkles className="w-3 h-3 text-pink-400" />
                      <span>Click to view details</span>
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Fallback metadata if no image */}
                    {!project.imageUrl && (
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span className="text-pink-400 font-semibold">{project.category}</span>
                        <div className="flex items-center gap-2">
                          {project.featured && (
                            <span className="flex items-center gap-1 text-[11px] text-pink-400 font-medium">
                              <Star className="w-3 h-3 fill-pink-400" />
                              Featured
                            </span>
                          )}
                          <span aria-hidden="true" className="text-zinc-700">·</span>
                          <span>{project.year}</span>
                        </div>
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack Tags (click to filter tag) */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400">
                      {project.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTag(tag);
                          }}
                          className={`font-mono px-2 py-0.5 rounded text-[10px] transition-colors ${
                            selectedTag.toLowerCase() === tag.toLowerCase()
                              ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                              : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-pink-300 hover:border-pink-500/40'
                          }`}
                          title={`Filter by tag ${tag}`}
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>

                    {/* Card Actions Footer */}
                    <div className="pt-4 border-t border-zinc-850 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-400 group-hover:text-pink-300 transition-colors">
                        <span>System Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>

                      {/* Direct External Action Links */}
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-800 transition-colors"
                            title="Direct link: Open GitHub repository"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 text-zinc-400 hover:text-pink-400 rounded-lg hover:bg-zinc-800 transition-colors"
                            title="Direct link: Launch live system"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
