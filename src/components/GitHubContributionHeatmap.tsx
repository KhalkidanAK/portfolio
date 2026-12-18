import React, { useState } from 'react';
import { Flame, Zap, Award, Activity } from 'lucide-react';
import { ContributionDay, GitHubHeatmapData } from '../types/portfolio';

interface GitHubContributionHeatmapProps {
  heatmapData?: GitHubHeatmapData;
  githubUsername: string;
}

export const GitHubContributionHeatmap: React.FC<GitHubContributionHeatmapProps> = ({
  heatmapData,
  githubUsername,
}) => {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  if (!heatmapData || !heatmapData.weeks || heatmapData.weeks.length === 0) {
    return null;
  }

  const { weeks, totalContributions, currentStreak, longestStreak } = heatmapData;

  const getCellColor = (level: 0 | 1 | 2 | 3 | 4) => {
    switch (level) {
      case 0:
        return 'bg-zinc-900 border-zinc-800/80 hover:border-zinc-600';
      case 1:
        return 'bg-pink-950/80 border-pink-900/70 hover:border-pink-500 text-pink-200';
      case 2:
        return 'bg-pink-800 border-pink-700 hover:border-pink-400';
      case 3:
        return 'bg-pink-600 border-pink-500 hover:border-pink-300';
      case 4:
        return 'bg-pink-400 border-pink-300 hover:border-white shadow-[0_0_8px_rgba(244,114,182,0.8)]';
      default:
        return 'bg-zinc-900 border-zinc-800';
    }
  };

  const monthLabels: string[] = [];
  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let lastMonth = -1;
  for (const week of weeks) {
    const firstDay = week.days[0];
    if (!firstDay) continue;
    const month = new Date(`${firstDay.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      monthLabels.push(shortMonths[month]);
      lastMonth = month;
    }
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 mb-8 space-y-5 shadow-lg shadow-pink-950/10">
      {/* Heatmap Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-850 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-pink-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              GitHub Contribution Graph
            </h3>
          </div>
          <p className="text-xs text-zinc-400">
            Year-round commit history, pull requests, and repository activity for{' '}
            <strong className="text-zinc-200">@{githubUsername}</strong>.
          </p>
        </div>

        {/* Unboxed Stats Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
          <div className="flex items-center gap-1.5 text-zinc-300">
            <Zap className="w-3.5 h-3.5 text-pink-400" />
            <span>
              <strong className="text-white font-mono">{totalContributions}</strong>{' '}
              {totalContributions === 1 ? 'contribution' : 'contributions'}
            </span>
          </div>

          <span aria-hidden="true" className="text-zinc-700">
            ·
          </span>

          <div className="flex items-center gap-1.5 text-zinc-300">
            <Flame className="w-3.5 h-3.5 text-pink-400" />
            <span>
              <strong className="text-white font-mono">{currentStreak}</strong>{' '}
              {currentStreak === 1 ? 'day' : 'days'} streak
            </span>
          </div>

          <span aria-hidden="true" className="text-zinc-700 hidden sm:inline">
            ·
          </span>

          <div className="hidden sm:flex items-center gap-1.5 text-zinc-300">
            <Award className="w-3.5 h-3.5 text-pink-400" />
            <span>
              Peak: <strong className="text-white font-mono">{longestStreak}</strong>{' '}
              {longestStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>
      </div>

      {/* Heatmap Grid Container */}
      <div className="overflow-x-auto pb-2 scrollbar-thin">
        <div className="min-w-[720px] select-none">
          {/* Month labels along top */}
          <div className="flex justify-between pl-8 pr-2 pb-2 text-[10px] font-medium text-zinc-400">
            {monthLabels.map((m, idx) => (
              <span key={idx} className="w-12 text-left">
                {m}
              </span>
            ))}
          </div>

          {/* Grid Rows: 7 days of the week */}
          <div className="flex gap-1.5">
            {/* Weekday indicators */}
            <div className="flex flex-col justify-between py-1 text-[9px] text-zinc-500 font-mono w-6 shrink-0 leading-none">
              <span className="h-3">Mon</span>
              <span className="h-3">Wed</span>
              <span className="h-3">Fri</span>
            </div>

            {/* Weeks Columns */}
            <div className="flex gap-1 flex-1">
              {weeks.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1">
                  {week.days.map((day) => {
                    const formattedDate = new Date(day.date).toLocaleDateString(undefined, {
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    });

                    return (
                      <div
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-xs border transition-transform duration-75 cursor-pointer hover:scale-125 ${getCellColor(
                          day.level
                        )}`}
                        title={`${day.count} contributions on ${formattedDate}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Details: Active Hover Tooltip + Intensity Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-zinc-850 text-xs">
        {/* Dynamic Hover Inspector */}
        <div className="text-[11px] text-zinc-300 min-h-[20px] flex items-center gap-1.5">
          {hoveredDay ? (
            <span>
              <strong className="text-pink-400 font-mono">{hoveredDay.count}</strong> contributions on{' '}
              <span className="text-white font-medium">
                {new Date(hoveredDay.date).toLocaleDateString(undefined, {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </span>
          ) : (
            <span className="text-zinc-500">Hover over any square for exact daily activity count</span>
          )}
        </div>

        {/* Level Legend in Pink and Black */}
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 self-end sm:self-auto">
          <span>Less</span>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-xs bg-zinc-900 border border-zinc-800" title="0 contributions" />
            <span className="h-2.5 w-2.5 rounded-xs bg-pink-950/80 border border-pink-900" title="1-2 contributions" />
            <span className="h-2.5 w-2.5 rounded-xs bg-pink-800 border border-pink-700" title="3-5 contributions" />
            <span className="h-2.5 w-2.5 rounded-xs bg-pink-600 border border-pink-500" title="6-8 contributions" />
            <span className="h-2.5 w-2.5 rounded-xs bg-pink-400 border border-pink-300" title="9+ contributions" />
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
};
