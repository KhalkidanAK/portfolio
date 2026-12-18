import React, { useState } from 'react';
import {
  Github,
  Star,
  GitFork,
  RefreshCw,
  ExternalLink,
  Calendar,
  Search,
  Users,
  FolderGit2,
  AlertCircle,
} from 'lucide-react';
import { GitHubStats } from '../types/portfolio';
import { filterAndRankRepos } from '../utils/github';
import { GitHubContributionHeatmap } from './GitHubContributionHeatmap';
import { GitHubLanguagePieChart } from './GitHubLanguagePieChart';

interface GitHubShowcaseProps {
  stats: GitHubStats;
  githubUsername: string;
  isSyncing: boolean;
  onRefresh: () => void;
}

export const GitHubShowcase: React.FC<GitHubShowcaseProps> = ({
  stats,
  githubUsername,
  isSyncing,
  onRefresh,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  // Available languages from stats
  const availableLanguages = [
    'All',
    ...Array.from(new Set(stats.repos.map((r) => r.language).filter(Boolean) as string[])),
  ];

  const filteredRepos = filterAndRankRepos(stats.repos, searchQuery, selectedLanguage);

  // Derived metrics for detailed summary cards (strictly from live GitHub data)
  const totalReposCount = stats.user ? stats.user.public_repos : stats.repos.length;
  const followersCount = stats.user ? stats.user.followers : 0;
  const followingCount = stats.user ? stats.user.following : 0;
  const topStarred = stats.mostStarredRepo || (stats.repos[0]
    ? { name: stats.repos[0].name, stars: stats.repos[0].stargazers_count }
    : { name: '—', stars: 0 });
  const avgStarsPerRepo = (stats.totalStars / Math.max(stats.repos.length, 1)).toFixed(1);

  return (
    <section id="github" className="py-20 border-b border-zinc-900 bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-400">
              Live GitHub Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Open-Source Activity & Code Repositories
            </h2>
            <p className="text-sm text-zinc-400">
              Live statistics and contribution metrics synchronized directly with GitHub account{' '}
              <strong className="text-zinc-200">@{githubUsername}</strong> via the GitHub REST API.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRefresh}
              disabled={isSyncing}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-pink-500/50 hover:text-pink-300 transition-all disabled:opacity-50 cursor-pointer"
              title="Fetch fresh data from GitHub REST API"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-pink-400 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync GitHub'}</span>
            </button>

            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-black bg-pink-500 rounded-lg hover:bg-pink-400 shadow-sm shadow-pink-500/25 transition-colors cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>View Profile</span>
              <ExternalLink className="w-3 h-3 text-black/80" />
            </a>
          </div>
        </div>

        {/* Sync Info / Rate limit notice if present */}
        {stats.error && (
          <div className="mb-6 rounded-lg border border-pink-500/30 bg-pink-500/10 p-3.5 text-xs text-pink-200 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-pink-300">Notice: {stats.error}</p>
              <p className="mt-0.5 text-pink-200/80">
                No fake or sample repositories are displayed. Try clicking Sync GitHub again, or update your username in the Admin CMS.
              </p>
            </div>
          </div>
        )}

        {/* DETAILED SUMMARY CARDS IN PINK AND BLACK */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Card 1: Total Repositories */}
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-3 relative overflow-hidden group hover:border-pink-500/50 hover:bg-zinc-900/40 transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Total Repositories</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                <FolderGit2 className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white tracking-tight font-mono tabular-nums">
                {totalReposCount}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Public projects & systems on GitHub
              </p>
            </div>
            <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="text-zinc-400">
                Active stacks: <strong className="text-zinc-200 font-mono tabular-nums">{stats.topLanguages.length}</strong>
              </span>
              <a
                href={`https://github.com/${githubUsername}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="text-pink-400 hover:text-pink-300 font-medium inline-flex items-center gap-1"
              >
                <span>Browse</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Card 2: Stars Earned */}
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-3 relative overflow-hidden group hover:border-pink-500/50 hover:bg-zinc-900/40 transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Stars Earned</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                <Star className="w-4 h-4 fill-pink-400/20" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-pink-400 tracking-tight font-mono tabular-nums">
                {stats.totalStars}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Community starlight across codebase
              </p>
            </div>
            <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-400">
              {stats.totalStars > 0 ? (
                <>
                  <span className="truncate max-w-[130px]" title={topStarred.name}>
                    Top: <strong className="text-pink-300">{topStarred.name}</strong>
                  </span>
                  <span className="text-zinc-400 font-mono tabular-nums">~{avgStarsPerRepo}/repo</span>
                </>
              ) : (
                <>
                  <span className="text-zinc-500">No stars yet</span>
                  <span className="text-zinc-500 font-mono tabular-nums">0/repo</span>
                </>
              )}
            </div>
          </div>

          {/* Card 3: Followers & Network */}
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-3 relative overflow-hidden group hover:border-pink-500/50 hover:bg-zinc-900/40 transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Developer Network</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white tracking-tight font-mono tabular-nums">
                {followersCount}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Followers connecting on GitHub
              </p>
            </div>
            <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-400">
              <span>
                Following: <strong className="text-zinc-200 font-mono tabular-nums">{followingCount}</strong>
              </span>
              <span className={followersCount > 0 || followingCount > 0 ? 'text-pink-400 font-medium' : 'text-zinc-500 font-medium'}>
                {followersCount > 0 || followingCount > 0 ? 'Active Peer' : 'Growing Network'}
              </span>
            </div>
          </div>

          {/* Card 4: Forks & Community Reach */}
          <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-3 relative overflow-hidden group hover:border-pink-500/50 hover:bg-zinc-900/40 transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Community Forks</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                <GitFork className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-pink-400 tracking-tight font-mono tabular-nums">
                {stats.totalForks}
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">
                Repositories forked & reused
              </p>
            </div>
            <div className="pt-3 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="text-zinc-400">Code Reusability</span>
              <span className={stats.totalForks > 0 ? 'text-pink-400 font-medium' : 'text-zinc-500 font-medium'}>
                {stats.totalForks > 0 ? 'High Impact' : 'Open Source'}
              </span>
            </div>
          </div>
        </div>

        {/* CONTRIBUTION ACTIVITY HEATMAP */}
        <GitHubContributionHeatmap
          heatmapData={stats.heatmap}
          githubUsername={githubUsername}
        />

        {/* D3 PROGRAMMING LANGUAGES PIE / DONUT CHART */}
        {stats.topLanguages.length > 0 && (
          <GitHubLanguagePieChart
            languages={stats.topLanguages}
            totalRepos={totalReposCount}
          />
        )}

        {/* Repository Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search repositories by name or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Language Selector Button Tabs */}
          <div className="flex flex-wrap items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-850">
            {availableLanguages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  selectedLanguage === lang
                    ? 'bg-pink-500 text-black font-bold shadow-xs'
                    : 'text-zinc-400 hover:text-pink-300'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Repositories Grid */}
        {filteredRepos.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-8 text-center text-xs text-zinc-400">
            {isSyncing
              ? 'Loading live repositories from GitHub...'
              : stats.repos.length === 0
              ? `No public repositories loaded for @${githubUsername}.`
              : 'No repositories found matching your filter criteria.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRepos.map((repo) => (
              <div
                key={repo.id}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-5 hover:border-pink-500/50 hover:bg-zinc-900/50 transition-all shadow-sm"
              >
                <div className="space-y-3">
                  {/* Repo Title and External Link */}
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-sm text-zinc-100 hover:text-pink-400 transition-colors flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5 text-zinc-400 group-hover:text-pink-400 shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </a>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-500 hover:text-pink-400 p-1"
                      aria-label={`Open repository ${repo.name} on GitHub`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {repo.description || `Public GitHub repository by @${githubUsername}.`}
                  </p>

                  {/* Unboxed Metadata (Topic Tags & Language) */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-zinc-400">
                    {repo.language && (
                      <span className="text-pink-400 font-mono text-[11px] font-medium">
                        {repo.language}
                      </span>
                    )}
                    {repo.topics && repo.topics.length > 0 && (
                      <>
                        <span aria-hidden="true" className="text-zinc-700">·</span>
                        <span className="text-zinc-400 font-mono text-[10px]">
                          {repo.topics.slice(0, 3).join(', ')}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Footer: Stars, Forks, Updated date */}
                <div className="pt-4 mt-4 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-zinc-400 font-mono tabular-nums">
                      <Star className="w-3 h-3 text-pink-400/90" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1 text-zinc-400 font-mono tabular-nums">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[10px]">
                    <Calendar className="w-3 h-3 text-zinc-600" />
                    {new Date(repo.updated_at).toLocaleDateString(undefined, {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
