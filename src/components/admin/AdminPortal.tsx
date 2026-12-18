import React, { useEffect, useRef, useState } from 'react';
import {
  User,
  FolderGit2,
  Github,
  Award,
  Clock,
  Mail,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Save,
  Check,
  ExternalLink,
  RefreshCw,
  LogOut,
  ArrowLeft,
  Star,
  FileJson,
  RotateCcw,
  LayoutDashboard,
} from 'lucide-react';
import {
  PortfolioData,
  ProfileData,
  Project,
  TimelineItem,
} from '../../types/portfolio';
import { exportPortfolioJSON, importPortfolioJSON, resetPortfolioData, sanitizeUrl } from '../../utils/storage';

interface AdminPortalProps {
  data: PortfolioData;
  gitHubRepoCount?: number;
  onUpdateData: (newData: PortfolioData) => void;
  onExit: () => void;
  onSignOut: () => void;
  onTriggerGitHubSync: () => void;
  isSyncingGitHub: boolean;
}

type AdminTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'github'
  | 'skills'
  | 'timeline'
  | 'messages'
  | 'settings';

export const AdminPortal: React.FC<AdminPortalProps> = ({
  data,
  gitHubRepoCount = 0,
  onUpdateData,
  onExit,
  onSignOut,
  onTriggerGitHubSync,
  isSyncingGitHub,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Profile Form state
  const [profileForm, setProfileForm] = useState<ProfileData>(data.profile);

  // GitHub username state
  const [githubUsernameInput, setGithubUsernameInput] = useState(data.githubUsername);

  // Project editing state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectForm, setProjectForm] = useState<Omit<Project, 'id'>>({
    title: '',
    category: 'Information Systems',
    summary: '',
    description: '',
    problem: '',
    solution: '',
    impact: '',
    tags: ['React', 'TypeScript'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    year: '2025',
  });
  const [tagsInput, setTagsInput] = useState('React, TypeScript, SQL');

  // Timeline editing state
  const [isAddingTimeline, setIsAddingTimeline] = useState(false);
  const [timelineForm, setTimelineForm] = useState<Omit<TimelineItem, 'id'>>({
    title: '',
    organization: '',
    location: 'Haramaya, Ethiopia',
    period: '2024 - Present',
    type: 'experience',
    description: '',
    highlights: [],
  });
  const [timelineHighlightsInput, setTimelineHighlightsInput] = useState('');

  // Passcode setting
  const [newPasscode, setNewPasscode] = useState(data.adminPasscode);
  const toastTimerRef = useRef<number | null>(null);

  // Keep form inputs in sync when data changes (e.g. JSON import or reset)
  useEffect(() => {
    setProfileForm(data.profile);
    setGithubUsernameInput(data.githubUsername);
    setNewPasscode(data.adminPasscode);
  }, [data.profile, data.githubUsername, data.adminPasscode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showNotification = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setSaveToast(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setSaveToast(null);
      toastTimerRef.current = null;
    }, 3000);
  };

  // Profile Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedProfile: ProfileData = {
      ...profileForm,
      avatarUrl: sanitizeUrl(profileForm.avatarUrl) || '/profile.jpg',
      socials: {
        ...profileForm.socials,
        github: sanitizeUrl(profileForm.socials.github),
        linkedin: sanitizeUrl(profileForm.socials.linkedin),
        telegram: sanitizeUrl(profileForm.socials.telegram),
        twitter: sanitizeUrl(profileForm.socials.twitter),
        website: sanitizeUrl(profileForm.socials.website),
      },
    };
    const updated: PortfolioData = {
      ...data,
      profile: sanitizedProfile,
    };
    onUpdateData(updated);
    showNotification('Profile & Social Links updated locally!');
  };

  // GitHub Settings Save
  const handleSaveGitHubUsername = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = githubUsernameInput.trim() || 'KhalkidanAK';
    const updated: PortfolioData = {
      ...data,
      githubUsername: clean,
    };
    onUpdateData(updated);
    showNotification(`GitHub username saved as @${clean}`);
    onTriggerGitHubSync();
  };

  // Projects Management
  const handleStartAddProject = () => {
    setIsAddingProject(true);
    setEditingProject(null);
    setProjectForm({
      title: '',
      category: 'Information Systems',
      summary: '',
      description: '',
      problem: '',
      solution: '',
      impact: '',
      tags: ['React', 'PostgreSQL'],
      imageUrl: '',
      githubUrl: '',
      liveUrl: '',
      featured: true,
      year: new Date().getFullYear().toString(),
    });
    setTagsInput('React, PostgreSQL, Information Science');
  };

  const handleStartEditProject = (proj: Project) => {
    setEditingProject(proj);
    setIsAddingProject(false);
    setProjectForm({
      title: proj.title,
      category: proj.category,
      summary: proj.summary,
      description: proj.description,
      problem: proj.problem,
      solution: proj.solution,
      impact: proj.impact,
      tags: proj.tags,
      imageUrl: proj.imageUrl || '',
      githubUrl: proj.githubUrl || '',
      liveUrl: proj.liveUrl || '',
      featured: proj.featured,
      year: proj.year,
    });
    setTagsInput(proj.tags.join(', '));
  };

  const handleSaveProjectForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const sanitizedProjectFields = {
      ...projectForm,
      imageUrl: sanitizeUrl(projectForm.imageUrl),
      githubUrl: sanitizeUrl(projectForm.githubUrl),
      liveUrl: sanitizeUrl(projectForm.liveUrl),
    };

    let updatedProjects: Project[];
    if (editingProject) {
      updatedProjects = data.projects.map((p) =>
        p.id === editingProject.id ? { ...sanitizedProjectFields, id: editingProject.id, tags: parsedTags } : p
      );
      showNotification('Project updated.');
    } else {
      const newProj: Project = {
        ...sanitizedProjectFields,
        id: `proj-${Date.now()}`,
        tags: parsedTags,
      };
      updatedProjects = [newProj, ...data.projects];
      showNotification('New project added.');
    }

    onUpdateData({ ...data, projects: updatedProjects });
    setIsAddingProject(false);
    setEditingProject(null);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const updated = data.projects.filter((p) => p.id !== id);
      onUpdateData({ ...data, projects: updated });
      showNotification('Project deleted.');
    }
  };

  const handleToggleProjectFeatured = (id: string) => {
    const updated = data.projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
    onUpdateData({ ...data, projects: updated });
  };

  // Messages Actions
  const handleToggleMessageRead = (id: string) => {
    const updated = data.messages.map((m) => (m.id === id ? { ...m, read: !m.read } : m));
    onUpdateData({ ...data, messages: updated });
  };

  const handleDeleteMessage = (id: string) => {
    const updated = data.messages.filter((m) => m.id !== id);
    onUpdateData({ ...data, messages: updated });
    showNotification('Message deleted from inbox.');
  };

  // Backup & Restore
  const handleExportJSON = () => {
    const json = exportPortfolioJSON(data);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kalkidan-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Portfolio backup JSON downloaded.');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = importPortfolioJSON(content);
      if (res.success && res.data) {
        onUpdateData(res.data);
        showNotification('Portfolio data restored successfully!');
      } else {
        alert(res.error || 'Failed to import JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetDefaults = () => {
    if (
      confirm(
        'Are you sure you want to reset all local portfolio data back to the default @KhalkidanAK profile?'
      )
    ) {
      const resetData = resetPortfolioData();
      onUpdateData(resetData);
      showNotification('Portfolio reset to defaults.');
    }
  };

  const handleSavePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPasscode.trim()) return;
    onUpdateData({ ...data, adminPasscode: newPasscode.trim() });
    showNotification('Admin passcode updated successfully.');
  };

  const unreadMessagesCount = data.messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen bg-black text-zinc-100 pb-20">
      {/* Top Banner */}
      <div className="border-b border-zinc-800 bg-black/95 px-4 py-3 sm:px-6">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-200 bg-zinc-900 hover:bg-zinc-800 rounded-md transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public View</span>
            </button>
            <div className="hidden sm:block text-xs text-zinc-400">
              Admin CMS · <span className="text-pink-400 font-semibold">{data.profile.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveToast && (
              <span className="text-xs font-medium text-pink-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                {saveToast}
              </span>
            )}
            <button
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-8">
        {/* Navigation Tabs (Valid button tabs) */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950 rounded-xl border border-zinc-800 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'overview'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'profile'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile & Bio</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'projects'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Projects ({data.projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('github')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'github'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Github className="w-4 h-4" />
            <span>GitHub Sync</span>
          </button>

          <button
            onClick={() => setActiveTab('skills')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'skills'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Skills Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'timeline'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Journey ({data.timeline.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors relative ${
              activeTab === 'messages'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Messages ({data.messages.length})</span>
            {unreadMessagesCount > 0 && (
              <span className="h-4 min-w-4 px-1 rounded-full bg-pink-500 text-black text-[10px] font-bold font-mono tabular-nums flex items-center justify-center">
                {unreadMessagesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'settings'
                ? 'bg-pink-500 text-black font-semibold'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Backup & Settings</span>
          </button>
        </div>

        {/* Tab 0: Dashboard Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                  Admin Command Center
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Welcome, {data.profile.name}
                </h2>
                <p className="text-xs text-zinc-400">
                  Manage your portfolio, GitHub synchronization, research systems, and visitor inquiries.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onTriggerGitHubSync}
                  disabled={isSyncingGitHub}
                  className="px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-medium text-zinc-200 hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-pink-400 ${isSyncingGitHub ? 'animate-spin' : ''}`} />
                  <span>{isSyncingGitHub ? 'Syncing...' : 'Sync GitHub'}</span>
                </button>
                <button
                  onClick={onExit}
                  className="px-4 py-2 rounded-lg bg-pink-500 text-black font-bold text-xs hover:bg-pink-400 transition-colors shadow-xs"
                >
                  View Public Site
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveTab('messages')}
                className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-2 cursor-pointer hover:border-pink-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Inquiries Inbox</span>
                  <Mail className="w-4 h-4 text-pink-400" />
                </div>
                <div className="text-2xl font-bold text-white font-mono">
                  {data.messages.length}
                </div>
                <p className="text-[11px] text-pink-400 font-medium">
                  {unreadMessagesCount} unread message{unreadMessagesCount === 1 ? '' : 's'}
                </p>
              </div>

              <div
                onClick={() => setActiveTab('projects')}
                className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-2 cursor-pointer hover:border-pink-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Managed Projects</span>
                  <FolderGit2 className="w-4 h-4 text-pink-400" />
                </div>
                <div className="text-2xl font-bold text-white font-mono">
                  {data.projects.length}
                </div>
                <p className="text-[11px] text-pink-400 font-medium">
                  + {gitHubRepoCount} live from GitHub
                </p>
              </div>

              <div
                onClick={() => setActiveTab('github')}
                className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-2 cursor-pointer hover:border-pink-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>GitHub Connection</span>
                  <Github className="w-4 h-4 text-pink-400" />
                </div>
                <div className="text-lg font-bold text-white truncate">
                  @{data.githubUsername}
                </div>
                <p className="text-[11px] text-zinc-400">
                  Live API synchronization
                </p>
              </div>

              <div
                onClick={() => setActiveTab('skills')}
                className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-5 space-y-2 cursor-pointer hover:border-pink-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Competencies</span>
                  <Award className="w-4 h-4 text-pink-400" />
                </div>
                <div className="text-2xl font-bold text-white font-mono">
                  {data.skills.reduce((acc, c) => acc + c.skills.length, 0)}
                </div>
                <p className="text-[11px] text-zinc-400">
                  Across {data.skills.length} technical domains
                </p>
              </div>
            </div>

            {/* Quick Actions Shortcuts */}
            <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-6 space-y-4">
              <h3 className="text-sm font-bold text-white">Quick Management Shortcuts</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <button
                  onClick={() => {
                    handleStartAddProject();
                    setActiveTab('projects');
                  }}
                  className="p-3 rounded-lg bg-black border border-zinc-800 hover:border-pink-500/50 text-left transition-colors"
                >
                  <Plus className="w-4 h-4 text-pink-400 mb-1" />
                  <span className="font-semibold text-zinc-200 block">Add New Project</span>
                  <span className="text-[11px] text-zinc-500">Publish a new system</span>
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className="p-3 rounded-lg bg-black border border-zinc-800 hover:border-pink-500/50 text-left transition-colors"
                >
                  <User className="w-4 h-4 text-pink-400 mb-1" />
                  <span className="font-semibold text-zinc-200 block">Update Bio & Info</span>
                  <span className="text-[11px] text-zinc-500">Edit university background</span>
                </button>

                <button
                  onClick={() => setActiveTab('messages')}
                  className="p-3 rounded-lg bg-black border border-zinc-800 hover:border-pink-500/50 text-left transition-colors"
                >
                  <Mail className="w-4 h-4 text-pink-400 mb-1" />
                  <span className="font-semibold text-zinc-200 block">Inbox Messages</span>
                  <span className="text-[11px] text-zinc-500">Review inquiries</span>
                </button>

                <button
                  onClick={handleExportJSON}
                  className="p-3 rounded-lg bg-black border border-zinc-800 hover:border-pink-500/50 text-left transition-colors"
                >
                  <FileJson className="w-4 h-4 text-pink-400 mb-1" />
                  <span className="font-semibold text-zinc-200 block">Backup Portfolio</span>
                  <span className="text-[11px] text-zinc-500">Download JSON snapshot</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Profile & Socials */}
        {activeTab === 'profile' && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white mb-2">Profile & Social Accounts</h2>
            <p className="text-xs text-zinc-400 mb-6">
              Manage your public name, university background, bio, and all social media connections.
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">Full Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">Professional Title</label>
                  <input
                    type="text"
                    value={profileForm.title}
                    onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">University</label>
                  <input
                    type="text"
                    value={profileForm.university}
                    onChange={(e) => setProfileForm({ ...profileForm, university: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">Department</label>
                  <input
                    type="text"
                    value={profileForm.department}
                    onChange={(e) => setProfileForm({ ...profileForm, department: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">Location</label>
                  <input
                    type="text"
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300">Graduation Year</label>
                  <input
                    type="text"
                    value={profileForm.graduationYear}
                    onChange={(e) => setProfileForm({ ...profileForm, graduationYear: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">Current Availability Status</label>
                <input
                  type="text"
                  value={profileForm.status}
                  onChange={(e) => setProfileForm({ ...profileForm, status: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">Short Bio</label>
                <textarea
                  rows={2}
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">Comprehensive Academic Background (About Section)</label>
                <textarea
                  rows={4}
                  value={profileForm.aboutLong}
                  onChange={(e) => setProfileForm({ ...profileForm, aboutLong: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                />
              </div>

              {/* Social Channels Config */}
              <div className="pt-4 border-t border-zinc-800 space-y-4">
                <h3 className="text-sm font-bold text-white">Connected Social Media & Contact Links</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Contact Email</label>
                    <input
                      type="email"
                      value={profileForm.socials.email}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          socials: { ...profileForm.socials, email: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">GitHub Profile Link</label>
                    <input
                      type="text"
                      value={profileForm.socials.github}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          socials: { ...profileForm.socials, github: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">LinkedIn Profile Link</label>
                    <input
                      type="text"
                      value={profileForm.socials.linkedin}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          socials: { ...profileForm.socials, linkedin: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Telegram Link</label>
                    <input
                      type="text"
                      value={profileForm.socials.telegram}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          socials: { ...profileForm.socials, telegram: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">X (Twitter) Link</label>
                    <input
                      type="text"
                      value={profileForm.socials.twitter}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          socials: { ...profileForm.socials, twitter: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Avatar Image URL</label>
                    <input
                      type="text"
                      value={profileForm.avatarUrl}
                      onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-pink-500 text-black font-bold text-xs hover:bg-pink-400 transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile Updates</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: Projects Manager */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Project Portfolio Manager</h2>
                <p className="text-xs text-zinc-400">
                  Add, edit, or feature systems, repositories, and academic software.
                </p>
              </div>

              {!isAddingProject && !editingProject && (
                <button
                  onClick={handleStartAddProject}
                  className="px-4 py-2 rounded-lg bg-pink-500 text-black font-semibold text-xs hover:bg-pink-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Project</span>
                </button>
              )}
            </div>

            {/* Add / Edit Form Modal/Card */}
            {(isAddingProject || editingProject) && (
              <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-6 space-y-4">
                <h3 className="text-sm font-bold text-white">
                  {editingProject ? 'Edit Project' : 'Create New Project'}
                </h3>

                <form onSubmit={handleSaveProjectForm} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Project Title</label>
                      <input
                        type="text"
                        required
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Category</label>
                      <select
                        value={projectForm.category}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            category: e.target.value as Project['category'],
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      >
                        <option value="Web Development">Web Development</option>
                        <option value="Data Analysis">Data Analysis</option>
                        <option value="Information Systems">Information Systems</option>
                        <option value="Academic & Research">Academic & Research</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">GitHub Repository Link</label>
                      <input
                        type="text"
                        placeholder="https://github.com/KhalkidanAK/..."
                        value={projectForm.githubUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Live Demo URL (optional)</label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={projectForm.liveUrl}
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Project Screenshot / Image URL (optional)</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/... or your CDN URL"
                      value={projectForm.imageUrl || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Short Summary</label>
                    <textarea
                      rows={2}
                      required
                      value={projectForm.summary}
                      onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Problem Addressed</label>
                      <textarea
                        rows={2}
                        value={projectForm.problem}
                        onChange={(e) => setProjectForm({ ...projectForm, problem: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Architectural Solution</label>
                      <textarea
                        rows={2}
                        value={projectForm.solution}
                        onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-300">Impact & Key Outcomes</label>
                    <input
                      type="text"
                      value={projectForm.impact}
                      onChange={(e) => setProjectForm({ ...projectForm, impact: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-medium text-zinc-300">
                        Tech Stack Tags (comma separated)
                      </label>
                      <input
                        type="text"
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-zinc-300">Year</label>
                      <input
                        type="text"
                        value={projectForm.year}
                        onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="featured-check"
                      checked={projectForm.featured}
                      onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                      className="rounded border-zinc-700 text-pink-500 focus:ring-pink-500"
                    />
                    <label htmlFor="featured-check" className="text-xs text-zinc-300 font-medium">
                      Display as Featured Project on Portfolio
                    </label>
                  </div>

                  <div className="pt-3 flex justify-end gap-2 border-t border-zinc-800">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingProject(false);
                        setEditingProject(null);
                      }}
                      className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs font-semibold rounded-lg bg-pink-500 text-black hover:bg-pink-400"
                    >
                      {editingProject ? 'Update Project' : 'Save Project'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Existing Projects List */}
            <div className="space-y-3">
              {data.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="text-pink-400 font-medium">{proj.category}</span>
                      <span aria-hidden="true" className="text-zinc-700">·</span>
                      <span>{proj.year}</span>
                      {proj.featured && (
                        <>
                          <span aria-hidden="true" className="text-zinc-700">·</span>
                          <span className="text-pink-400 font-semibold">Featured</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-white">{proj.title}</h3>
                    <p className="text-xs text-zinc-300 line-clamp-2">{proj.summary}</p>
                    <div className="text-[11px] text-zinc-500 font-mono">
                      {proj.tags.join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleToggleProjectFeatured(proj.id)}
                      className={`p-2 rounded-lg text-xs font-medium border transition-colors ${
                        proj.featured
                          ? 'bg-pink-500/10 border-pink-500/30 text-pink-300'
                          : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                      }`}
                      title="Toggle Featured"
                    >
                      <Star className={`w-4 h-4 ${proj.featured ? 'fill-pink-400 text-pink-400' : ''}`} />
                    </button>

                    <button
                      onClick={() => handleStartEditProject(proj)}
                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white"
                      title="Edit Project"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-red-400"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: GitHub Sync Settings */}
        {activeTab === 'github' && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">GitHub API Connection</h2>
              <p className="text-xs text-zinc-400">
                Connect your live GitHub handle to automatically retrieve public repositories, star counts, forks, and language breakdowns.
              </p>
            </div>

            <form onSubmit={handleSaveGitHubUsername} className="space-y-4 max-w-xl">
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">GitHub Handle / Username</label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-xs">@</span>
                    <input
                      type="text"
                      value={githubUsernameInput}
                      onChange={(e) => setGithubUsernameInput(e.target.value)}
                      placeholder="e.g. KhalkidanAK"
                      className="w-full pl-7 pr-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 focus:outline-none focus:border-pink-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-pink-500 text-black font-semibold text-xs hover:bg-pink-400 transition-colors"
                  >
                    Save Handle
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onTriggerGitHubSync}
                  disabled={isSyncingGitHub}
                  className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-medium hover:bg-zinc-800 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-pink-400 ${isSyncingGitHub ? 'animate-spin' : ''}`} />
                  <span>{isSyncingGitHub ? 'Fetching GitHub API...' : 'Test & Sync Now'}</span>
                </button>

                <a
                  href={`https://github.com/${data.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-zinc-400 hover:text-pink-400 inline-flex items-center gap-1"
                >
                  <span>Open github.com/{data.githubUsername}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>

            <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-400 space-y-2">
              <p className="font-semibold text-zinc-300">How the GitHub integration functions:</p>
              <ul className="list-disc list-inside space-y-1 text-zinc-400">
                <li>Fetches real-time public repositories from GitHub REST API v3.</li>
                <li>Calculates aggregate stars, forks, and percentage distributions for languages like TypeScript, Python, and SQL.</li>
                <li>Shows an honest empty state (no fake/sample repos) if GitHub&apos;s rate limit (60 requests/hr unauthenticated) is reached.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 4: Skills Matrix Manager */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Skills & Competencies Matrix</h2>
              <p className="text-xs text-zinc-400">
                Adjust proficiency levels or add specialized technologies in your curriculum.
              </p>
            </div>

            <div className="space-y-6">
              {data.skills.map((categoryGroup, catIndex) => (
                <div
                  key={categoryGroup.category}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-5 space-y-4"
                >
                  <h3 className="text-sm font-bold text-pink-400">{categoryGroup.category}</h3>

                  <div className="space-y-3">
                    {categoryGroup.skills.map((skill, skillIndex) => (
                      <div
                        key={skill.name}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-black p-3 rounded-lg border border-zinc-800"
                      >
                        <div className="space-y-0.5">
                          <span className="font-semibold text-white">{skill.name}</span>
                          {skill.highlight && (
                            <span className="text-[11px] text-zinc-500 block">
                              {skill.highlight}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="40"
                              max="100"
                              value={skill.level}
                              onChange={(e) => {
                                const newLevel = parseInt(e.target.value, 10);
                                const newSkills = data.skills.map((cat, cIdx) =>
                                  cIdx !== catIndex
                                    ? cat
                                    : {
                                        ...cat,
                                        skills: cat.skills.map((s, sIdx) =>
                                          sIdx !== skillIndex ? s : { ...s, level: newLevel }
                                        ),
                                      }
                                );
                                onUpdateData({ ...data, skills: newSkills });
                              }}
                              className="w-24 accent-pink-500"
                            />
                            <span className="font-mono text-pink-400 w-8 text-right">
                              {skill.level}%
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              const newSkills = data.skills.map((cat, cIdx) =>
                                cIdx !== catIndex
                                  ? cat
                                  : {
                                      ...cat,
                                      skills: cat.skills.filter((_, sIdx) => sIdx !== skillIndex),
                                    }
                              );
                              onUpdateData({ ...data, skills: newSkills });
                              showNotification(`Removed ${skill.name}`);
                            }}
                            className="p-1 text-zinc-500 hover:text-red-400"
                            title="Delete skill"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Journey / Timeline Manager */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Academic Journey & Experience</h2>
                <p className="text-xs text-zinc-400">
                  Manage education records at Haramaya University, leadership roles, and internships.
                </p>
              </div>

              {!isAddingTimeline && (
                <button
                  onClick={() => setIsAddingTimeline(true)}
                  className="px-4 py-2 rounded-lg bg-pink-500 text-black font-semibold text-xs hover:bg-pink-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Timeline Item</span>
                </button>
              )}
            </div>

            {isAddingTimeline && (
              <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-6 space-y-4">
                <h3 className="text-sm font-bold text-white">Add Journey Item</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!timelineForm.title) return;
                    const highlights = timelineHighlightsInput
                      .split('\n')
                      .map((h) => h.trim())
                      .filter(Boolean);

                    const newItem: TimelineItem = {
                      ...timelineForm,
                      id: `time-${Date.now()}`,
                      highlights,
                    };

                    onUpdateData({ ...data, timeline: [newItem, ...data.timeline] });
                    setTimelineForm({
                      title: '',
                      organization: '',
                      location: 'Haramaya, Ethiopia',
                      period: '2024 - Present',
                      type: 'experience',
                      description: '',
                      highlights: [],
                    });
                    setTimelineHighlightsInput('');
                    setIsAddingTimeline(false);
                    showNotification('Timeline entry saved.');
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-300">Title / Role</label>
                      <input
                        type="text"
                        required
                        value={timelineForm.title}
                        onChange={(e) => setTimelineForm({ ...timelineForm, title: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-300">Organization / University</label>
                      <input
                        type="text"
                        required
                        value={timelineForm.organization}
                        onChange={(e) => setTimelineForm({ ...timelineForm, organization: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-300">Type</label>
                      <select
                        value={timelineForm.type}
                        onChange={(e) =>
                          setTimelineForm({
                            ...timelineForm,
                            type: e.target.value as TimelineItem['type'],
                          })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      >
                        <option value="education">Education</option>
                        <option value="leadership">Leadership</option>
                        <option value="experience">Experience</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-300">Period</label>
                      <input
                        type="text"
                        value={timelineForm.period}
                        onChange={(e) => setTimelineForm({ ...timelineForm, period: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-300">Location</label>
                      <input
                        type="text"
                        value={timelineForm.location}
                        onChange={(e) => setTimelineForm({ ...timelineForm, location: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-300">Description</label>
                    <textarea
                      rows={2}
                      value={timelineForm.description}
                      onChange={(e) => setTimelineForm({ ...timelineForm, description: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-300">Key Highlights (one per line)</label>
                    <textarea
                      rows={3}
                      value={timelineHighlightsInput}
                      onChange={(e) => setTimelineHighlightsInput(e.target.value)}
                      placeholder="Organized bootcamp for 50+ students&#10;Maintained top GPA"
                      className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingTimeline(false)}
                      className="px-4 py-2 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs font-semibold rounded-lg bg-pink-500 text-black hover:bg-pink-400"
                    >
                      Save Item
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-3">
              {data.timeline.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 sm:p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="text-pink-400 capitalize">{item.type}</span>
                      <span aria-hidden="true" className="text-zinc-700">·</span>
                      <span>{item.period}</span>
                      <span aria-hidden="true" className="text-zinc-700">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-zinc-300">{item.organization}</p>
                    <p className="text-xs text-zinc-400 pt-1">{item.description}</p>
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="list-disc list-inside text-[11px] text-zinc-400 pt-1 space-y-0.5">
                        {item.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      const updated = data.timeline.filter((t) => t.id !== item.id);
                      onUpdateData({ ...data, timeline: updated });
                      showNotification('Item removed.');
                    }}
                    className="p-1.5 text-zinc-500 hover:text-red-400 shrink-0"
                    title="Delete timeline item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: Messages Inbox */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Contact Inquiries Inbox</h2>
                <p className="text-xs text-zinc-400">
                  Messages submitted by visitors through your portfolio contact form.
                </p>
              </div>
              <span className="text-xs text-zinc-400">
                Total: <strong className="text-white">{data.messages.length}</strong> · Unread:{' '}
                <strong className="text-pink-400">{unreadMessagesCount}</strong>
              </span>
            </div>

            {data.messages.length === 0 ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-12 text-center text-xs text-zinc-400">
                No messages in the inbox yet. Test the contact form on the public view to see entries here!
              </div>
            ) : (
              <div className="space-y-4">
                {data.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl border p-5 space-y-3 transition-colors ${
                      msg.read
                        ? 'border-zinc-800/90 bg-zinc-950/60'
                        : 'border-pink-500/40 bg-pink-500/5'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        {!msg.read && (
                          <span className="h-2 w-2 rounded-full bg-pink-400 shrink-0" />
                        )}
                        <span className="font-bold text-white text-sm">{msg.name}</span>
                        <span className="text-zinc-400 font-mono text-[11px]">&lt;{msg.email}&gt;</span>
                      </div>
                      <span className="text-zinc-500 text-[11px]">
                        {new Date(msg.timestamp).toLocaleString()}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-pink-400">
                      Subject: {msg.subject}
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed bg-black/60 p-3.5 rounded-lg border border-zinc-800/90">
                      {msg.message}
                    </p>

                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <a
                          href={`mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(
                            `Re: ${msg.subject}`
                          )}&body=${encodeURIComponent(
                            `Hello ${msg.name},\n\nThank you for reaching out!`
                          )}`}
                          className="px-3 py-1.5 rounded-lg bg-pink-500 text-black text-xs font-semibold hover:bg-pink-400 inline-flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Reply via Email</span>
                        </a>

                        <button
                          onClick={() => handleToggleMessageRead(msg.id)}
                          className="text-xs text-zinc-400 hover:text-white"
                        >
                          {msg.read ? 'Mark as Unread' : 'Mark as Read'}
                        </button>
                      </div>

                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-1.5 text-zinc-500 hover:text-red-400"
                        title="Delete message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 7: Backup, Export & System Settings */}
        {activeTab === 'settings' && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8 space-y-8">
            <div>
              <h2 className="text-lg font-bold text-white">Data Management & Security</h2>
              <p className="text-xs text-zinc-400">
                Backup your portfolio data, restore from backup, change your admin passcode, or reset defaults.
              </p>
            </div>

            {/* Passcode changer */}
            <div className="space-y-4 max-w-md">
              <h3 className="text-sm font-bold text-white">Admin Security Passcode</h3>
              <form onSubmit={handleSavePasscode} className="space-y-2">
                <label className="text-xs text-zinc-300 block">Passcode</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-black border border-zinc-800 text-zinc-200 font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>

            {/* Export / Import Section */}
            <div className="pt-6 border-t border-zinc-800 space-y-4">
              <h3 className="text-sm font-bold text-white">Data Backup & Migration</h3>
              <p className="text-xs text-zinc-400">
                Export all your portfolio data (projects, skills, profile, messages) as a single JSON file to keep an offline backup or transfer to another browser.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={handleExportJSON}
                  className="px-4 py-2.5 rounded-lg bg-pink-500 text-black text-xs font-bold hover:bg-pink-400 transition-colors inline-flex items-center gap-2"
                >
                  <FileJson className="w-4 h-4" />
                  <span>Download Backup JSON</span>
                </button>

                <label className="px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-medium hover:bg-zinc-800 hover:text-white cursor-pointer inline-flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-pink-400" />
                  <span>Restore from JSON File</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJSON}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Reset to defaults */}
            <div className="pt-6 border-t border-zinc-800 space-y-3">
              <h3 className="text-sm font-bold text-red-400">Reset to Defaults</h3>
              <p className="text-xs text-zinc-400">
                Restore the default @KhalkidanAK profile from the GitHub README (clears local browser edits).
              </p>
              <button
                onClick={handleResetDefaults}
                className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-semibold hover:bg-red-500/20 transition-colors inline-flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Portfolio to Initial Defaults</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
