import {
  ContributionDay,
  ContributionWeek,
  GitHubHeatmapData,
  GitHubRepo,
  GitHubStats,
  GitHubUser,
  Project,
} from '../types/portfolio';

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

/**
 * Pure function: calculates language breakdown from a list of GitHub repositories.
 */
export function calculateLanguageBreakdown(repos: GitHubRepo[]): LanguageStat[] {
  const languageCounts: Record<string, number> = {};
  let totalWithLanguage = 0;

  for (const repo of repos) {
    if (repo.language && repo.language.trim() !== '') {
      const lang = repo.language.trim();
      languageCounts[lang] = (languageCounts[lang] || 0) + 1;
      totalWithLanguage++;
    }
  }

  if (totalWithLanguage === 0) {
    return [];
  }

  const result: LanguageStat[] = Object.entries(languageCounts).map(([language, count]) => ({
    language,
    count,
    percentage: Math.round((count / totalWithLanguage) * 100),
  }));

  result.sort((a, b) => b.count - a.count);
  return result;
}

/**
 * Pure function: calculates total stars, forks, and top starred repo.
 */
export function calculateRepoTotals(repos: GitHubRepo[]): {
  totalStars: number;
  totalForks: number;
  mostStarredRepo?: { name: string; stars: number };
} {
  let totalStars = 0;
  let totalForks = 0;
  let mostStarredRepo: { name: string; stars: number } | undefined = undefined;
  let maxStars = -1;

  for (const repo of repos) {
    const stars = repo.stargazers_count || 0;
    totalStars += stars;
    totalForks += repo.forks_count || 0;

    if (stars > maxStars && stars > 0) {
      maxStars = stars;
      mostStarredRepo = { name: repo.name, stars };
    }
  }

  return { totalStars, totalForks, mostStarredRepo };
}

/**
 * Pure function: filters and sorts repositories by priority.
 */
export function filterAndRankRepos(
  repos: GitHubRepo[],
  query = '',
  selectedLanguage = 'All'
): GitHubRepo[] {
  const cleanQuery = query.toLowerCase().trim();

  return repos
    .filter((repo) => {
      const matchesQuery =
        !cleanQuery ||
        repo.name.toLowerCase().includes(cleanQuery) ||
        (repo.description && repo.description.toLowerCase().includes(cleanQuery)) ||
        repo.topics?.some((t) => t.toLowerCase().includes(cleanQuery));

      const matchesLang =
        selectedLanguage === 'All' ||
        (repo.language && repo.language.toLowerCase() === selectedLanguage.toLowerCase());

      return matchesQuery && matchesLang;
    })
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
}

/**
 * Pure helper: maps contribution count to intensity level (0..4).
 */
export function countToLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
}

/**
 * Formats a Date object as YYYY-MM-DD in local time.
 */
function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Pure function: builds a 52-week contribution heatmap strictly from real event counts.
 * Days without recorded activity stay at 0 (no synthetic/fake data).
 */
export function generateContributionHeatmap(
  rawEventCounts: Record<string, number> = {}
): GitHubHeatmapData {
  const weeks: ContributionWeek[] = [];
  const totalDays = 52 * 7;

  const endDate = new Date();
  endDate.setHours(0, 0, 0, 0);
  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - totalDays + 1);

  let longestStreak = 0;
  let tempStreak = 0;
  let totalContributions = 0;
  const dayOfWeekTotals = [0, 0, 0, 0, 0, 0, 0];

  const currentDay = new Date(startDate);
  let currentWeek: ContributionDay[] = [];

  for (let i = 0; i < totalDays; i++) {
    const dateStr = formatLocalDate(currentDay);
    const dayOfWeek = currentDay.getDay();
    const count = Math.max(0, rawEventCounts[dateStr] || 0);

    totalContributions += count;
    dayOfWeekTotals[dayOfWeek] += count;

    if (count > 0) {
      tempStreak++;
      if (tempStreak > longestStreak) longestStreak = tempStreak;
    } else {
      tempStreak = 0;
    }

    currentWeek.push({
      date: dateStr,
      count,
      level: countToLevel(count),
    });

    if (currentWeek.length === 7) {
      weeks.push({ days: [...currentWeek] });
      currentWeek = [];
    }

    currentDay.setDate(currentDay.getDate() + 1);
  }

  let currentStreak = 0;
  for (let w = weeks.length - 1; w >= 0; w--) {
    const days = weeks[w].days;
    let broke = false;
    for (let d = days.length - 1; d >= 0; d--) {
      if (days[d].count > 0) {
        currentStreak++;
      } else {
        broke = true;
        break;
      }
    }
    if (broke) break;
  }

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let mostActiveDay = '—';
  let maxDaySum = 0;
  dayOfWeekTotals.forEach((val, idx) => {
    if (val > maxDaySum) {
      maxDaySum = val;
      mostActiveDay = dayNames[idx];
    }
  });

  return {
    weeks,
    totalContributions,
    currentStreak,
    longestStreak,
    mostActiveDay,
  };
}

/**
 * Infers a portfolio project category strictly from a GitHub repo's metadata.
 */
function inferProjectCategory(repo: GitHubRepo, username: string): Project['category'] {
  const lowerName = repo.name.toLowerCase();
  const lowerDesc = (repo.description || '').toLowerCase();
  const lowerLang = (repo.language || '').toLowerCase();
  const topics = repo.topics.map((t) => t.toLowerCase());

  if (lowerName === username.toLowerCase() || topics.includes('research') || lowerDesc.includes('readme')) {
    return 'Academic & Research';
  }
  if (
    lowerLang === 'python' ||
    lowerLang === 'r' ||
    lowerLang === 'jupyter notebook' ||
    topics.some((t) => ['data', 'ml', 'nlp', 'analytics', 'machine-learning', 'data-science'].includes(t))
  ) {
    return 'Data Analysis';
  }
  if (
    lowerLang === 'sql' ||
    lowerDesc.includes('system') ||
    lowerDesc.includes('database') ||
    topics.some((t) => ['database', 'sql', 'information-systems', 'management'].includes(t))
  ) {
    return 'Information Systems';
  }
  return 'Web Development';
}

/**
 * Pure function: converts real GitHub repositories into portfolio Project entries.
 */
export function mapReposToProjects(repos: GitHubRepo[], username: string): Project[] {
  const sorted = [...repos].sort((a, b) => {
    if (b.stargazers_count !== a.stargazers_count) {
      return b.stargazers_count - a.stargazers_count;
    }
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
  });

  return sorted.map((repo) => {
    const isProfileRepo = repo.name.toLowerCase() === username.toLowerCase();
    const tags: string[] = [];
    if (repo.language) tags.push(repo.language);
    for (const topic of repo.topics || []) {
      if (!tags.some((t) => t.toLowerCase() === topic.toLowerCase())) {
        tags.push(topic);
      }
    }
    if (tags.length === 0) tags.push('GitHub');

    const title = repo.name
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    const summary =
      repo.description?.trim() ||
      `Public ${repo.language || 'GitHub'} repository maintained by @${username}.`;

    const updatedYear = String(new Date(repo.updated_at).getFullYear());
    const statsSummary = `${repo.stargazers_count} star${repo.stargazers_count === 1 ? '' : 's'} · ${repo.forks_count} fork${repo.forks_count === 1 ? '' : 's'}`;

    return {
      id: `gh-${repo.id}`,
      title: isProfileRepo ? `${repo.name} (Profile README)` : title,
      category: inferProjectCategory(repo, username),
      summary,
      description: summary,
      problem: `Public repository hosted on GitHub under ${username}/${repo.name}.`,
      solution: repo.language
        ? `Built primarily with ${repo.language}${repo.topics.length ? ` (${repo.topics.join(', ')})` : ''}.`
        : 'Source code and documentation maintained directly on GitHub.',
      impact: `Live GitHub metrics: ${statsSummary}.`,
      tags: tags.slice(0, 6),
      githubUrl: repo.html_url,
      liveUrl: repo.homepage || '',
      featured: !isProfileRepo || sorted.length <= 2,
      year: updatedYear,
    };
  });
}

/**
 * Honest empty GitHub state (used during initial load or when the API is unreachable).
 * Contains zero fake/sample repositories or synthetic contributions.
 */
export function getEmptyGitHubStats(_username: string, error?: string): GitHubStats {
  return {
    user: null,
    repos: [],
    topLanguages: [],
    totalStars: 0,
    totalForks: 0,
    mostStarredRepo: undefined,
    heatmap: generateContributionHeatmap({}),
    lastSynced: '',
    error,
  };
}

/**
 * Fetches live GitHub user profile, public repositories, and contribution history.
 * Never fabricates sample repositories or pseudo-random commits.
 */
export async function fetchGitHubData(username: string): Promise<GitHubStats> {
  const cleanUsername = username.trim();
  if (!cleanUsername) {
    return getEmptyGitHubStats('', 'No GitHub username configured.');
  }

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };

    const [userRes, reposRes, eventsRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?per_page=100&sort=updated`,
        { headers }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/events/public?per_page=100`,
        { headers }
      ).catch(() => null),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(cleanUsername)}?y=last`
      ).catch(() => null),
    ]);

    if (!userRes.ok) {
      if (userRes.status === 404) {
        return getEmptyGitHubStats(cleanUsername, `GitHub user "${cleanUsername}" was not found.`);
      }
      if (userRes.status === 403) {
        return getEmptyGitHubStats(
          cleanUsername,
          'GitHub API rate limit reached. Please try syncing again later.'
        );
      }
      return getEmptyGitHubStats(cleanUsername, `GitHub API error (status ${userRes.status}).`);
    }

    const userData: GitHubUser = await userRes.json();
    let reposData: GitHubRepo[] = [];

    if (reposRes.ok) {
      const rawRepos = await reposRes.json();
      if (Array.isArray(rawRepos)) {
        reposData = rawRepos
          .filter((r: any) => !r.private)
          .map((r: any) => ({
            id: r.id,
            name: r.name,
            description: r.description || null,
            html_url: r.html_url,
            homepage: r.homepage || null,
            stargazers_count: r.stargazers_count || 0,
            forks_count: r.forks_count || 0,
            language: r.language || null,
            topics: Array.isArray(r.topics) ? r.topics : [],
            updated_at: r.updated_at || new Date().toISOString(),
            created_at: r.created_at || new Date().toISOString(),
          }));
      }
    }

    // Prefer full-year real contribution data from public contributions API;
    // fall back to real GitHub public events if unavailable.
    const eventCounts: Record<string, number> = {};
    let loadedContributions = false;

    if (contribRes && contribRes.ok) {
      try {
        const contribJson = await contribRes.json();
        if (Array.isArray(contribJson?.contributions)) {
          for (const item of contribJson.contributions) {
            if (item?.date && typeof item.count === 'number' && item.count > 0) {
              eventCounts[item.date] = item.count;
            }
          }
          loadedContributions = true;
        }
      } catch {
        // Fall through to GitHub public events
      }
    }

    if (!loadedContributions && eventsRes && eventsRes.ok) {
      try {
        const events = await eventsRes.json();
        if (Array.isArray(events)) {
          for (const ev of events) {
            if (ev.created_at) {
              const d = ev.created_at.split('T')[0];
              const commits = ev.payload?.commits?.length || 1;
              eventCounts[d] = (eventCounts[d] || 0) + commits;
            }
          }
        }
      } catch {
        // Ignore event parse failures
      }
    }

    const heatmap = generateContributionHeatmap(eventCounts);
    const totals = calculateRepoTotals(reposData);
    const languages = calculateLanguageBreakdown(reposData);

    return {
      user: userData,
      repos: reposData,
      topLanguages: languages,
      totalStars: totals.totalStars,
      totalForks: totals.totalForks,
      mostStarredRepo: totals.mostStarredRepo,
      heatmap,
      lastSynced: new Date().toISOString(),
    };
  } catch (err: any) {
    return getEmptyGitHubStats(
      cleanUsername,
      err?.message || 'Unable to connect to GitHub API right now.'
    );
  }
}
