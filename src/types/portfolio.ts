export interface SocialLinks {
  github: string;
  linkedin: string;
  telegram: string;
  twitter: string;
  email: string;
  phone?: string;
  website?: string;
}

export type BackgroundTheme = 'pink' | 'grid' | 'constellation' | 'obsidian' | 'minimal' | 'emerald';

export interface ProfileData {
  name: string;
  title: string;
  university: string;
  department: string;
  location: string;
  bio: string;
  aboutLong: string;
  graduationYear: string;
  status: string;
  avatarUrl: string;
  socials: SocialLinks;
  resumeUrl?: string;
  backgroundBio?: string;
  academicBackground?: string;
  personalJourney?: string;
  philosophy?: string;
  futureGoals?: string;
}

export type PageRoute = 'home' | 'background' | 'github' | 'projects' | 'academic' | 'contact' | 'admin';


export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Data Analysis'
  | 'Information Systems'
  | 'Academic & Research';

export interface Project {
  id: string;
  title: string;
  category: 'Web Development' | 'Data Analysis' | 'Information Systems' | 'Academic & Research';
  summary: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: number;
    highlight?: string;
  }[];
}

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  type: 'education' | 'experience' | 'leadership';
  description: string;
  highlights: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
  replied?: boolean;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  created_at: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface GitHubHeatmapData {
  weeks: ContributionWeek[];
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  mostActiveDay: string;
}

export interface GitHubStats {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  topLanguages: { language: string; count: number; percentage: number }[];
  totalStars: number;
  totalForks: number;
  mostStarredRepo?: { name: string; stars: number };
  heatmap?: GitHubHeatmapData;
  lastSynced: string;
  error?: string;
}

export interface PortfolioData {
  profile: ProfileData;
  projects: Project[];
  skills: SkillCategory[];
  timeline: TimelineItem[];
  messages: ContactMessage[];
  githubUsername: string;
  adminPasscode: string;
  backgroundTheme: BackgroundTheme;
}

