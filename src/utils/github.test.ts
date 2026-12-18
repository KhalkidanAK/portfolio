import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLanguageBreakdown,
  calculateRepoTotals,
  countToLevel,
  generateContributionHeatmap,
  getEmptyGitHubStats,
  mapReposToProjects,
} from './github';
import { GitHubRepo } from '../types/portfolio';

const mockRepos: GitHubRepo[] = [
  {
    id: 1,
    name: 'portfolio',
    description: 'Information Science Portfolio — Kalkidan Digafe',
    html_url: 'https://github.com/KhalkidanAK/portfolio',
    homepage: 'https://portfolio-khalkidan.vercel.app',
    stargazers_count: 5,
    forks_count: 2,
    language: 'TypeScript',
    topics: ['react', 'vite'],
    updated_at: '2026-12-18T10:00:00Z',
    created_at: '2026-12-18T09:00:00Z',
  },
  {
    id: 2,
    name: 'KhalkidanAK',
    description: 'GitHub profile README - Information Science Student at Haramaya University',
    html_url: 'https://github.com/KhalkidanAK/KhalkidanAK',
    homepage: null,
    stargazers_count: 1,
    forks_count: 0,
    language: 'TypeScript',
    topics: [],
    updated_at: '2026-12-17T10:00:00Z',
    created_at: '2026-12-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'data-analysis-lab',
    description: 'Python data analysis coursework',
    html_url: 'https://github.com/KhalkidanAK/data-analysis-lab',
    homepage: null,
    stargazers_count: 2,
    forks_count: 1,
    language: 'Python',
    topics: ['data'],
    updated_at: '2026-12-10T10:00:00Z',
    created_at: '2026-11-01T00:00:00Z',
  },
];

test('calculateLanguageBreakdown aggregates counts and percentages correctly', () => {
  const stats = calculateLanguageBreakdown(mockRepos);
  assert.equal(stats.length, 2);
  const tsStat = stats.find((s) => s.language === 'TypeScript');
  const pyStat = stats.find((s) => s.language === 'Python');

  assert.ok(tsStat, 'TypeScript stat must exist');
  assert.ok(pyStat, 'Python stat must exist');
  assert.equal(tsStat.count, 2);
  assert.equal(tsStat.percentage, 67);
  assert.equal(pyStat.count, 1);
  assert.equal(pyStat.percentage, 33);
});

test('calculateRepoTotals computes stars, forks, and mostStarredRepo', () => {
  const totals = calculateRepoTotals(mockRepos);
  assert.equal(totals.totalStars, 8);
  assert.equal(totals.totalForks, 3);
  assert.equal(totals.mostStarredRepo?.name, 'portfolio');
  assert.equal(totals.mostStarredRepo?.stars, 5);
});

test('countToLevel maps counts to levels 0..4 correctly', () => {
  assert.equal(countToLevel(0), 0);
  assert.equal(countToLevel(1), 1);
  assert.equal(countToLevel(2), 1);
  assert.equal(countToLevel(3), 2);
  assert.equal(countToLevel(5), 2);
  assert.equal(countToLevel(6), 3);
  assert.equal(countToLevel(8), 3);
  assert.equal(countToLevel(12), 4);
});

test('generateContributionHeatmap uses only real counts (no synthetic commits)', () => {
  const today = new Date();
  const key = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const emptyHeatmap = generateContributionHeatmap({});
  assert.equal(emptyHeatmap.weeks.length, 52);
  assert.equal(emptyHeatmap.totalContributions, 0);
  assert.equal(emptyHeatmap.currentStreak, 0);
  assert.equal(emptyHeatmap.longestStreak, 0);

  const realHeatmap = generateContributionHeatmap({ [key]: 4 });
  assert.equal(realHeatmap.totalContributions, 4);
  assert.equal(realHeatmap.currentStreak, 1);
  assert.equal(realHeatmap.longestStreak, 1);
});

test('getEmptyGitHubStats returns no fake repos', () => {
  const empty = getEmptyGitHubStats('KhalkidanAK', 'offline');
  assert.equal(empty.user, null);
  assert.equal(empty.repos.length, 0);
  assert.equal(empty.totalStars, 0);
  assert.equal(empty.error, 'offline');
});

test('mapReposToProjects maps real GitHub repos to portfolio projects', () => {
  const projects = mapReposToProjects(mockRepos, 'KhalkidanAK');
  assert.equal(projects.length, 3);
  assert.equal(projects[0].githubUrl, 'https://github.com/KhalkidanAK/portfolio');
  assert.equal(projects[0].liveUrl, 'https://portfolio-khalkidan.vercel.app');
  assert.equal(projects[1].category, 'Data Analysis');
  assert.equal(projects[2].category, 'Academic & Research');
});
