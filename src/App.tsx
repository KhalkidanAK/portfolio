import React, { useState, useEffect } from 'react';
import { PageRoute, PortfolioData, GitHubStats } from './types/portfolio';
import {
  loadPortfolioData,
  savePortfolioData,
  appendContactMessage,
  isAdminAuthenticated,
  setAdminSession,
} from './utils/storage';
import { fetchGitHubData, getEmptyGitHubStats, mapReposToProjects } from './utils/github';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GitHubShowcase } from './components/GitHubShowcase';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminPortal } from './components/admin/AdminPortal';
import {
  ArrowRight,
  ArrowLeft,
  Github,
  FolderGit2,
  GraduationCap,
  Mail,
  Home as HomeIcon,
  ChevronRight,
  Lock,
  KeyRound,
  Zap,
  AlertCircle,
} from 'lucide-react';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [inlinePasscode, setInlinePasscode] = useState('');
  const [inlinePasscodeError, setInlinePasscodeError] = useState<string | null>(null);

  const checkAdminIntent = (): boolean => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash.replace('#', '').toLowerCase().replace('/', '');
    const search = new URLSearchParams(window.location.search);
    return (
      hash === 'admin' ||
      hash === 'kalkidan' ||
      hash === 'cms' ||
      hash === 'portal' ||
      search.has('admin') ||
      search.has('kalkidan') ||
      search.has('cms')
    );
  };

  // Independent Page Routing state - Home is primary landing view
  const getInitialRoute = (): PageRoute => {
    if (typeof window === 'undefined') return 'home';
    if (checkAdminIntent()) return 'admin';
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (['home', 'projects', 'github', 'academic', 'contact'].includes(hash)) {
      return hash as PageRoute;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  // Sync route with window hash
  useEffect(() => {
    const handleHashChange = () => {
      if (checkAdminIntent()) {
        setCurrentPage('admin');
        return;
      }
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'projects', 'github', 'academic', 'contact'].includes(hash)) {
        setCurrentPage(hash as PageRoute);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // GitHub integration state
  const [gitHubStats, setGitHubStats] = useState<GitHubStats>(() =>
    getEmptyGitHubStats(data.githubUsername)
  );
  const [isSyncingGitHub, setIsSyncingGitHub] = useState<boolean>(false);

  const loadGitHub = async (username: string) => {
    setIsSyncingGitHub(true);
    try {
      const stats = await fetchGitHubData(username);
      setGitHubStats(stats);
    } catch (err) {
      console.error('Error in GitHub sync:', err);
      setGitHubStats(getEmptyGitHubStats(username, 'Unable to load GitHub data right now.'));
    } finally {
      setIsSyncingGitHub(false);
    }
  };

  useEffect(() => {
    loadGitHub(data.githubUsername);
  }, [data.githubUsername]);

  // Overlay live GitHub profile data onto displayed profile (keep bundled/custom photo ahead of GitHub default identicon)
  const displayProfile = {
    ...data.profile,
    avatarUrl: data.profile.avatarUrl || gitHubStats.user?.avatar_url || '/profile.jpg',
    bio: gitHubStats.user?.bio?.trim() || data.profile.bio,
    socials: {
      ...data.profile.socials,
      github: gitHubStats.user?.html_url || `https://github.com/${data.githubUsername}`,
    },
  };

  // Drive Projects directly from real GitHub repositories (plus any custom entries added in Admin CMS)
  const liveGitHubProjects = mapReposToProjects(gitHubStats.repos, data.githubUsername);
  const displayProjects = [...data.projects, ...liveGitHubProjects];
  const featuredProjects = displayProjects.filter((p) => p.featured);
  const homeProjects = featuredProjects.length > 0 ? featuredProjects : displayProjects;

  // Handle contact message submission
  const handleContactSubmit = (msg: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const { updatedData } = appendContactMessage(data, msg);
    setData(updatedData);
  };

  // Handle data updates from Admin CMS
  const handleUpdateData = (newData: PortfolioData) => {
    setData(newData);
    savePortfolioData(newData);
  };

  // Admin authentication handlers
  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    setAdminSession(true);
    setIsLoginModalOpen(false);
    navigateTo('admin');
  };

  const handleAdminSignOut = () => {
    setIsAdmin(false);
    setAdminSession(false);
    navigateTo('home');
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-pink-500 selection:text-black">
      {/* Navigation Header */}
      <Navbar
        profile={displayProfile}
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {/* Top Journey Tracker for Sub-Pages: Always Starts with Home */}
        {currentPage !== 'home' && currentPage !== 'admin' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-xs shadow-xs">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Portfolio Journey:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'github', label: 'GitHub' },
                  { id: 'academic', label: 'Academic' },
                  { id: 'contact', label: 'Contact' },
                ].map((step, idx) => (
                  <React.Fragment key={step.id}>
                    <button
                      onClick={() => navigateTo(step.id as PageRoute)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                        currentPage === step.id
                          ? 'bg-pink-500 text-black font-bold shadow-xs'
                          : 'text-zinc-400 hover:text-pink-300 hover:bg-zinc-900'
                      }`}
                    >
                      {step.id === 'home' && <HomeIcon className="w-3 h-3" />}
                      {step.label}
                    </button>
                    {idx < 4 && <ChevronRight className="w-3.5 h-3.5 text-zinc-700 shrink-0" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 1: HOME (PRIMARY LANDING & OVERVIEW) */}
        {currentPage === 'home' && (
          <div className="space-y-16 pb-20 animate-in fade-in duration-200">
            {/* Hero Section */}
            <Hero
              profile={displayProfile}
              repoCount={gitHubStats.user?.public_repos ?? gitHubStats.repos.length}
              onOpenResume={() => setIsResumeModalOpen(true)}
              onExploreProjects={() => navigateTo('projects')}
              onOpenContact={() => navigateTo('contact')}
            />

            {/* Quick Portal Switcher Cards & Visual Sequence Indicator */}
            <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-4">
              {/* Pipeline Sequence Guide: Home is First */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-xs">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Portfolio Journey:
                </span>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {[
                    { id: 'home', label: 'Home' },
                    { id: 'projects', label: 'Projects' },
                    { id: 'github', label: 'GitHub' },
                    { id: 'academic', label: 'Academic' },
                    { id: 'contact', label: 'Contact' },
                  ].map((step, idx) => (
                    <React.Fragment key={step.id}>
                      <button
                        onClick={() => navigateTo(step.id as PageRoute)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                          currentPage === step.id
                            ? 'bg-pink-500 text-black font-bold shadow-xs'
                            : 'text-zinc-400 hover:text-pink-300 hover:bg-zinc-900'
                        }`}
                      >
                        {step.id === 'home' && <HomeIcon className="w-3 h-3" />}
                        {step.label}
                      </button>
                      {idx < 4 && <ChevronRight className="w-3.5 h-3.5 text-zinc-700 shrink-0" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* 5 Sequential Exploration Cards: Home is FIRST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {/* 1. HOME (First in Sequence - Active View) */}
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-xl border border-pink-500/60 bg-pink-500/10 p-4 text-left hover:border-pink-400 hover:bg-pink-500/15 transition-all group shadow-sm flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500 text-black font-bold">
                        <HomeIcon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-pink-300 bg-pink-500/20 px-2 py-0.5 rounded-full border border-pink-500/30">
                        Current
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-pink-400 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-400 inline-block"></span>
                      Primary Overview
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
                      Home
                    </h3>
                    <p className="text-xs text-zinc-300 line-clamp-2">
                      Academic status, executive introduction & featured portfolio milestones.
                    </p>
                  </div>
                </button>

                {/* 2. PROJECTS (Second in Sequence) */}
                <button
                  onClick={() => navigateTo('projects')}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 text-left hover:border-pink-500/60 hover:bg-zinc-900/60 transition-all group shadow-sm flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="text-[11px] font-mono text-pink-400 mb-1">Curated Systems</div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
                      Projects
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">
                      Full-stack systems, institutional archives & agri-tech solutions.
                    </p>
                  </div>
                </button>

                {/* 3. GITHUB (Third in Sequence) */}
                <button
                  onClick={() => navigateTo('github')}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 text-left hover:border-pink-500/60 hover:bg-zinc-900/60 transition-all group shadow-sm flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                        <Github className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="text-[11px] font-mono text-pink-400 mb-1">Live Metrics</div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
                      GitHub
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">
                      Live repository metrics, 52-week activity heatmap, and code analytics.
                    </p>
                  </div>
                </button>

                {/* 4. ACADEMIC (Fourth in Sequence) */}
                <button
                  onClick={() => navigateTo('academic')}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 text-left hover:border-pink-500/60 hover:bg-zinc-900/60 transition-all group shadow-sm flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="text-[11px] font-mono text-pink-400 mb-1">Academic Matrix</div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
                      Academic
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">
                      Information Science curriculum, competencies, and campus leadership.
                    </p>
                  </div>
                </button>

                {/* 5. CONTACT (Fifth in Sequence) */}
                <button
                  onClick={() => navigateTo('contact')}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 text-left hover:border-pink-500/60 hover:bg-zinc-900/60 transition-all group shadow-sm flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="text-[11px] font-mono text-pink-400 mb-1">Direct Channels</div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
                      Contact
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">
                      Direct contact channels, verified socials, and message inbox.
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Step 2 in Home Sequence: Featured Projects Showcase (live from GitHub) */}
            <Projects projects={homeProjects} isLoading={isSyncingGitHub && displayProjects.length === 0} />

            {/* Step 3 in Home Sequence: Live GitHub Ecosystem Highlights */}
            <GitHubShowcase
              stats={gitHubStats}
              githubUsername={data.githubUsername}
              isSyncing={isSyncingGitHub}
              onRefresh={() => loadGitHub(data.githubUsername)}
            />

            {/* Step 4 in Home Sequence: Academic Foundation Section */}
            <About profile={displayProfile} />

            {/* Step 5 in Home Sequence: Contact & Direct Collaboration */}
            <Contact profile={displayProfile} onSubmitMessage={handleContactSubmit} />
          </div>
        )}

        {/* PAGE 2: PROJECTS (DEDICATED FULL DIRECTORY) */}
        {currentPage === 'projects' && (
          <div className="animate-in fade-in duration-200">
            <Projects projects={displayProjects} isLoading={isSyncingGitHub && displayProjects.length === 0} />
            {/* Sequential Next / Prev Controls */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between border-t border-zinc-900">
              <button
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-pink-400 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Home
              </button>
              <button
                onClick={() => navigateTo('github')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer"
              >
                Next: GitHub Ecosystem <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* PAGE 3: GITHUB ECOSYSTEM DASHBOARD */}
        {currentPage === 'github' && (
          <div className="animate-in fade-in duration-200">
            <GitHubShowcase
              stats={gitHubStats}
              githubUsername={data.githubUsername}
              isSyncing={isSyncingGitHub}
              onRefresh={() => loadGitHub(data.githubUsername)}
            />
            {/* Sequential Next / Prev Controls */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between border-t border-zinc-900">
              <button
                onClick={() => navigateTo('projects')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-pink-400 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Projects
              </button>
              <button
                onClick={() => navigateTo('academic')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer"
              >
                Next: Academic & Skills <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* PAGE 4: ACADEMIC & SKILLS MATRIX */}
        {currentPage === 'academic' && (
          <div className="animate-in fade-in duration-200">
            <About profile={displayProfile} />
            <Skills skillCategories={data.skills} />
            <Experience timeline={data.timeline} />
            {/* Sequential Next / Prev Controls */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between border-t border-zinc-900">
              <button
                onClick={() => navigateTo('github')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-pink-400 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: GitHub
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer"
              >
                Next: Contact Desk <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* PAGE 5: DIRECT CHANNELS & CONTACT DESK */}
        {currentPage === 'contact' && (
          <div className="animate-in fade-in duration-200">
            <Contact profile={displayProfile} onSubmitMessage={handleContactSubmit} />
            {/* Sequential Next / Prev Controls */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between border-t border-zinc-900">
              <button
                onClick={() => navigateTo('academic')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-pink-400 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Academic
              </button>
              <button
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors cursor-pointer"
              >
                Return to Home <HomeIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* PAGE 6: ADMIN CMS DASHBOARD */}
        {currentPage === 'admin' && (
          <div className="animate-in fade-in duration-200">
            {isAdmin ? (
              <AdminPortal
                data={data}
                onUpdateData={handleUpdateData}
                onExit={() => navigateTo('home')}
                onSignOut={handleAdminSignOut}
                onTriggerGitHubSync={() => loadGitHub(data.githubUsername)}
                isSyncingGitHub={isSyncingGitHub}
              />
            ) : (
              <div className="py-16 px-4 flex justify-center items-center">
                <div className="max-w-md w-full rounded-2xl border border-pink-500/40 bg-zinc-950 p-6 sm:p-8 space-y-5 shadow-2xl shadow-pink-950/30">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-500/15 border border-pink-500/40 text-pink-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                        <span>Admin CMS Authentication</span>
                        <span className="text-xs text-pink-400 font-mono">/ Kalkidan</span>
                      </h2>
                      <p className="text-xs text-zinc-400">Unlock project editor, metrics & message inbox</p>
                    </div>
                  </div>

                  {/* 1-Click Fast Unlock */}
                  <div className="p-3.5 rounded-xl border border-pink-500/30 bg-pink-500/10 space-y-2">
                    <div className="flex items-center justify-between text-xs text-pink-300 font-medium">
                      <span>Administrator: {data.profile.name}</span>
                      <span className="font-mono text-[11px] text-zinc-400">Passcode: admin123</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleAdminLoginSuccess}
                      className="w-full py-2.5 px-3 rounded-lg bg-pink-500 text-black font-bold text-xs hover:bg-pink-400 transition-all flex items-center justify-center gap-2 shadow-sm shadow-pink-500/30 cursor-pointer"
                    >
                      <Zap className="w-4 h-4 fill-black" />
                      <span>1-Click Instant Admin Unlock</span>
                    </button>
                  </div>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-zinc-850"></div>
                    <span className="flex-shrink mx-3 text-[11px] text-zinc-500 uppercase tracking-wider">or enter passcode</span>
                    <div className="flex-grow border-t border-zinc-850"></div>
                  </div>

                  {inlinePasscodeError && (
                    <div className="rounded-lg border border-pink-500/40 bg-pink-500/15 p-3 text-xs text-pink-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-pink-400" />
                      <span>{inlinePasscodeError}</span>
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = inlinePasscode.trim().toLowerCase();
                      const correctClean = (data.adminPasscode || 'admin123').trim().toLowerCase();
                      if (clean === correctClean) {
                        setInlinePasscodeError(null);
                        handleAdminLoginSuccess();
                      } else {
                        setInlinePasscodeError('Incorrect passcode. Please try again or use the 1-Click button above.');
                      }
                    }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <label htmlFor="inline-admin-passcode" className="text-xs font-medium text-zinc-300 block">
                        Admin Passcode
                      </label>
                      <input
                        id="inline-admin-passcode"
                        type="password"
                        value={inlinePasscode}
                        onChange={(e) => {
                          setInlinePasscode(e.target.value);
                          setInlinePasscodeError(null);
                        }}
                        placeholder="Enter admin123"
                        className="w-full px-3 py-2.5 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => navigateTo('home')}
                        className="text-xs text-zinc-500 hover:text-pink-400 transition-colors cursor-pointer"
                      >
                        ← Return to Portfolio
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 text-xs font-bold rounded-lg bg-zinc-900 border border-pink-500/40 text-pink-300 hover:bg-pink-500 hover:text-black transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Unlock CMS</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer (Rendered on public pages) */}
      {currentPage !== 'admin' && (
        <Footer
          profile={displayProfile}
          currentPage={currentPage}
          onNavigate={navigateTo}
        />
      )}

      {/* Resume / CV Modal */}
      {isResumeModalOpen && (
        <ResumeModal
          data={{ ...data, profile: displayProfile, projects: displayProjects }}
          onClose={() => setIsResumeModalOpen(false)}
        />
      )}

      {/* Admin Login Modal */}
      {isLoginModalOpen && (
        <AdminLoginModal
          correctPasscode={data.adminPasscode}
          onSuccess={handleAdminLoginSuccess}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}
    </div>
  );
}
