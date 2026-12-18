import React, { useMemo, useState } from 'react';
import * as d3 from 'd3';
import { PieChart, Code2 } from 'lucide-react';

export interface LanguageDatum {
  language: string;
  count: number;
  percentage: number;
}

interface GitHubLanguagePieChartProps {
  languages: LanguageDatum[];
  totalRepos: number;
}

// Cohesive shades of Pink, Fuchsia, Hot Pink, Rose, and Noir-Pink for "Pink and Black only"
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#ec4899', // Bright Pink
  Python: '#f472b6',     // Light Rose Pink
  JavaScript: '#ff2d75', // Hot Neon Pink
  SQL: '#db2777',        // Deep Magenta Pink
  HTML: '#f43f5e',       // Rose Crimson
  CSS: '#fbcfe8',        // Pastel Blush Pink
  Java: '#d946ef',       // Fuchsia Pink
  'C++': '#a21caf',      // Deep Orchid Pink
  C: '#be185d',          // Ruby Pink
  Shell: '#fda4af',      // Soft Salmon Pink
  Go: '#e11d48',         // Radiant Rose
  Rust: '#9d174d',       // Deep Raspberry
  PHP: '#831843',        // Dark Velvet Maroon Pink
};

const FALLBACK_PALETTE = [
  '#ec4899',
  '#f472b6',
  '#ff2d75',
  '#db2777',
  '#f43f5e',
  '#d946ef',
  '#fbcfe8',
  '#be185d',
  '#9d174d',
  '#fda4af',
];

export const GitHubLanguagePieChart: React.FC<GitHubLanguagePieChartProps> = ({
  languages,
  totalRepos,
}) => {
  const [hoveredLanguage, setHoveredLanguage] = useState<string | null>(null);

  // Filter out any invalid items
  const validLanguages = useMemo(
    () => languages.filter((l) => l.count > 0 && l.language),
    [languages]
  );

  // Total count of repositories with language info
  const totalWithLang = useMemo(
    () => validLanguages.reduce((sum, d) => sum + d.count, 0),
    [validLanguages]
  );

  // D3 Pie Generator
  const pieData = useMemo(() => {
    const pieGenerator = d3
      .pie<LanguageDatum>()
      .value((d) => d.count)
      .sort(null)
      .padAngle(0.03);

    return pieGenerator(validLanguages);
  }, [validLanguages]);

  // Radius dimensions for D3 Donut / Pie
  const size = 260;
  const radius = size / 2;
  const innerRadius = radius * 0.58;
  const outerRadius = radius * 0.88;
  const hoverOuterRadius = radius * 0.94;

  // D3 Arc Generator
  const arcGenerator = useMemo(() => {
    return d3
      .arc<d3.PieArcDatum<LanguageDatum>>()
      .innerRadius(innerRadius)
      .outerRadius(outerRadius)
      .cornerRadius(4);
  }, [innerRadius, outerRadius]);

  // D3 Arc Generator for hovered slice
  const hoverArcGenerator = useMemo(() => {
    return d3
      .arc<d3.PieArcDatum<LanguageDatum>>()
      .innerRadius(innerRadius)
      .outerRadius(hoverOuterRadius)
      .cornerRadius(5);
  }, [innerRadius, hoverOuterRadius]);

  const getColor = (languageName: string, index: number) => {
    return LANGUAGE_COLORS[languageName] || FALLBACK_PALETTE[index % FALLBACK_PALETTE.length];
  };

  const activeDatum = useMemo(() => {
    if (!hoveredLanguage) return null;
    return validLanguages.find((l) => l.language === hoveredLanguage) || null;
  }, [hoveredLanguage, validLanguages]);

  if (validLanguages.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 text-center text-xs text-zinc-400">
        No language distribution data available.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 mb-8 space-y-5 shadow-lg shadow-pink-950/10">
      {/* Chart Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-850 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <PieChart className="w-4 h-4 text-pink-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">
              Programming Languages Distribution
            </h3>
          </div>
          <p className="text-xs text-zinc-400">
            D3-powered breakdown of language usage across GitHub public codebases.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Code2 className="w-3.5 h-3.5 text-zinc-500" />
          <span>
            <strong className="text-zinc-200 font-mono">{validLanguages.length}</strong> Languages detected
          </span>
        </div>
      </div>

      {/* Main Container: D3 SVG Donut + Interactive Legend */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Donut Chart */}
        <div className="md:col-span-6 flex justify-center items-center relative">
          <div className="relative w-[260px] h-[260px]">
            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${size} ${size}`}
              className="overflow-visible select-none"
              role="img"
              aria-label="GitHub repositories programming languages distribution pie chart"
            >
              <g transform={`translate(${radius}, ${radius})`}>
                {pieData.map((slice, idx) => {
                  const isHovered = hoveredLanguage === slice.data.language;
                  const sliceColor = getColor(slice.data.language, idx);
                  const pathData = isHovered
                    ? hoverArcGenerator(slice) || ''
                    : arcGenerator(slice) || '';

                  return (
                    <path
                      key={slice.data.language}
                      d={pathData}
                      fill={sliceColor}
                      stroke="#000000"
                      strokeWidth={isHovered ? 2 : 1}
                      className="transition-all duration-150 cursor-pointer"
                      style={{
                        filter: isHovered
                          ? 'drop-shadow(0px 0px 8px rgba(236,72,153,0.7))'
                          : 'none',
                        opacity: hoveredLanguage && !isHovered ? 0.45 : 1,
                      }}
                      onMouseEnter={() => setHoveredLanguage(slice.data.language)}
                      onMouseLeave={() => setHoveredLanguage(null)}
                    />
                  );
                })}

                {/* Donut Inner Center Core */}
                <circle
                  r={innerRadius - 2}
                  fill="#000000"
                  stroke="#27272a"
                  strokeWidth="1"
                />
              </g>
            </svg>

            {/* Donut Center Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              {activeDatum ? (
                <>
                  <span
                    className="text-2xl font-black font-mono tracking-tight"
                    style={{ color: getColor(activeDatum.language, 0) }}
                  >
                    {activeDatum.percentage}%
                  </span>
                  <span className="text-[11px] font-bold text-white max-w-[100px] truncate">
                    {activeDatum.language}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    {activeDatum.count} repo{activeDatum.count > 1 ? 's' : ''}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-2xl font-black text-pink-400 font-mono tracking-tight">
                    {totalWithLang}
                  </span>
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                    Total
                  </span>
                  <span className="text-[10px] text-zinc-400">Repositories</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Legend in Pink and Black */}
        <div className="md:col-span-6 space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
            Language Breakdown
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
            {validLanguages.map((langItem, idx) => {
              const color = getColor(langItem.language, idx);
              const isSelected = hoveredLanguage === langItem.language;

              return (
                <button
                  key={langItem.language}
                  onMouseEnter={() => setHoveredLanguage(langItem.language)}
                  onMouseLeave={() => setHoveredLanguage(null)}
                  onClick={() =>
                    setHoveredLanguage(
                      hoveredLanguage === langItem.language ? null : langItem.language
                    )
                  }
                  className={`flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-pink-500 bg-pink-500/10 shadow-xs'
                      : 'border-zinc-850 bg-black/60 hover:border-pink-500/40 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-xs font-medium text-zinc-200 truncate">
                      {langItem.language}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs font-mono">
                    <span className="text-zinc-500 text-[11px]">{langItem.count}</span>
                    <span
                      className="font-bold text-[11px]"
                      style={{ color: isSelected ? color : '#f4f4f5' }}
                    >
                      {langItem.percentage}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Note */}
          <div className="pt-2 text-[10px] text-zinc-500 flex items-center justify-between">
            <span>Hover over slices or legend to inspect proportions</span>
            <span className="font-mono text-pink-400 font-semibold">{totalRepos} GitHub Repos</span>
          </div>
        </div>
      </div>
    </div>
  );
};
