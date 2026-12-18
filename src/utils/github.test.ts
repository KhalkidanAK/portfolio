import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLanguageBreakdown,
  calculateRepoTotals,
  filterAndRankRepos,
  countToLevel,
  generateContributionHeatmap,
} from './github';
import { GitHubRepo } from '../types/portfolio';

const mockRepos: GitHubRepo[] = [
  {
    id: 1,
    name: 'ethio-agri-portal',
    description: 'Crop market advisory for Eastern Ethiopia',
    html_url: 'https://github.com/kalkidandigafe/ethio-agri-portal',
    homepage: null,
    stargazers_count: 25,
    forks_count: 8,
    language: 'Python',
    topics: ['fastapi', 'agriculture'],
    updated_at: '2026-10-15T10:00:00Z',
    created_at: '2025-02-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'haramaya-scholar-hub',
    description: 'Scholarly repository system for Haramaya University',
    html_url: 'https://github.com/kalkidandigafe/haramaya-scholar-hub',
    homepage: null,
    stargazers_count: 15,
    forks_count: 4,
    language: 'TypeScript',
    topics: ['react', 'search'],
    updated_at: '2026-10-18T10:00:00Z',
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'campus-ehr',
    description: 'Clinic records system',
    html_url: 'https://github.com/kalkidandigafe/campus-ehr',
    homepage: null,
    stargazers_count: 5,
    forks_count: 1,
    language: 'TypeScript',
    topics: ['sql'],
    updated_at: '2026-09-01T10:00:00Z',
    created_at: '2024-11-01T00:00:00Z',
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
  assert.equal(totals.totalStars, 45); // 25 + 15 + 5
  assert.equal(totals.totalForks, 13); // 8 + 4 + 1
  assert.equal(totals.mostStarredRepo?.name, 'ethio-agri-portal');
  assert.equal(totals.mostStarredRepo?.stars, 25);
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

test('generateContributionHeatmap generates 52 weeks of 7 days', () => {
  const heatmap = generateContributionHeatmap({ '2026-10-15': 6 }, 10);
  assert.equal(heatmap.weeks.length, 52);
  for (const week of heatmap.weeks) {
    assert.equal(week.days.length, 7);
  }
  assert.ok(heatmap.totalContributions > 0);
  assert.ok(heatmap.longestStreak >= 1);
  assert.ok(typeof heatmap.mostActiveDay === 'string');
});
