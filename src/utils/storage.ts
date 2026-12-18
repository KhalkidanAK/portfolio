import { INITIAL_PORTFOLIO_DATA } from '../data/initialData';
import { ContactMessage, PortfolioData, ProfileData, Project, SkillCategory, TimelineItem } from '../types/portfolio';

export const STORAGE_KEY = 'kalkidan_portfolio_data_v4';
const ADMIN_SESSION_KEY = 'kalkidan_admin_authenticated';

/**
 * Validates and sanitizes user-supplied URLs to block unsafe schemes (e.g. javascript:).
 * Allows empty strings, relative paths starting with "/", http:, https:, and mailto:.
 */
export function sanitizeUrl(raw: string | undefined): string {
  const value = (raw || '').trim();
  if (!value) return '';
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  try {
    const parsed = new URL(value);
    if (['https:', 'http:', 'mailto:'].includes(parsed.protocol)) {
      return value;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Loads portfolio data from localStorage with graceful fallback and schema merging.
 */
export function loadPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') {
    return INITIAL_PORTFOLIO_DATA;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      savePortfolioData(INITIAL_PORTFOLIO_DATA);
      return INITIAL_PORTFOLIO_DATA;
    }

    const parsed = JSON.parse(raw);
    return {
      profile: {
        ...INITIAL_PORTFOLIO_DATA.profile,
        ...(parsed.profile || {}),
        socials: {
          ...INITIAL_PORTFOLIO_DATA.profile.socials,
          ...(parsed.profile?.socials || {}),
        },
      },
      projects: Array.isArray(parsed.projects) ? parsed.projects : INITIAL_PORTFOLIO_DATA.projects,
      skills: Array.isArray(parsed.skills) ? parsed.skills : INITIAL_PORTFOLIO_DATA.skills,
      timeline: Array.isArray(parsed.timeline) ? parsed.timeline : INITIAL_PORTFOLIO_DATA.timeline,
      messages: Array.isArray(parsed.messages) ? parsed.messages : INITIAL_PORTFOLIO_DATA.messages,
      githubUsername: parsed.githubUsername || INITIAL_PORTFOLIO_DATA.githubUsername,
      adminPasscode: parsed.adminPasscode || INITIAL_PORTFOLIO_DATA.adminPasscode,
      backgroundTheme: parsed.backgroundTheme || INITIAL_PORTFOLIO_DATA.backgroundTheme || 'pink',
    };
  } catch (err) {
    console.error('Failed to parse portfolio data from storage, resetting to default', err);
    return INITIAL_PORTFOLIO_DATA;
  }
}

/**
 * Saves current portfolio state to localStorage.
 */
export function savePortfolioData(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save portfolio data to storage', err);
  }
}

/**
 * Resets portfolio data to initial defaults.
 */
export function resetPortfolioData(): PortfolioData {
  savePortfolioData(INITIAL_PORTFOLIO_DATA);
  return INITIAL_PORTFOLIO_DATA;
}

/**
 * Exports data to JSON string for backup.
 * Omits plaintext adminPasscode by default for safety.
 */
export function exportPortfolioJSON(data: PortfolioData, includePasscode = false): string {
  const payload = includePasscode
    ? data
    : { ...data, adminPasscode: undefined };
  return JSON.stringify(payload, null, 2);
}

/**
 * Imports and validates portfolio JSON string.
 */
export function importPortfolioJSON(jsonStr: string): { success: boolean; data?: PortfolioData; error?: string } {
  try {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') {
      return { success: false, error: 'Invalid JSON structure: Root must be an object' };
    }

    if (!parsed.profile || !parsed.profile.name) {
      return { success: false, error: 'Invalid portfolio data: Missing profile.name' };
    }

    const mergedData: PortfolioData = {
      profile: {
        ...INITIAL_PORTFOLIO_DATA.profile,
        ...parsed.profile,
        socials: {
          ...INITIAL_PORTFOLIO_DATA.profile.socials,
          ...(parsed.profile?.socials || {}),
        },
      },
      projects: Array.isArray(parsed.projects) ? parsed.projects : INITIAL_PORTFOLIO_DATA.projects,
      skills: Array.isArray(parsed.skills) ? parsed.skills : INITIAL_PORTFOLIO_DATA.skills,
      timeline: Array.isArray(parsed.timeline) ? parsed.timeline : INITIAL_PORTFOLIO_DATA.timeline,
      messages: Array.isArray(parsed.messages) ? parsed.messages : INITIAL_PORTFOLIO_DATA.messages,
      githubUsername: parsed.githubUsername || INITIAL_PORTFOLIO_DATA.githubUsername,
      adminPasscode: parsed.adminPasscode || INITIAL_PORTFOLIO_DATA.adminPasscode,
      backgroundTheme: parsed.backgroundTheme || INITIAL_PORTFOLIO_DATA.backgroundTheme || 'pink',
    };

    savePortfolioData(mergedData);
    return { success: true, data: mergedData };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to parse JSON file' };
  }
}

/**
 * Adds a new contact message.
 */
export function appendContactMessage(
  data: PortfolioData,
  msg: Omit<ContactMessage, 'id' | 'timestamp' | 'read' | 'replied'>
): { updatedData: PortfolioData; newMessage: ContactMessage } {
  const newMessage: ContactMessage = {
    ...msg,
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    read: false,
    replied: false,
  };

  const updatedData: PortfolioData = {
    ...data,
    messages: [newMessage, ...data.messages],
  };

  savePortfolioData(updatedData);
  return { updatedData, newMessage };
}

/**
 * Updates message status (read / replied).
 */
export function setMessageStatus(
  data: PortfolioData,
  messageId: string,
  updates: Partial<Pick<ContactMessage, 'read' | 'replied'>>
): PortfolioData {
  const updatedData: PortfolioData = {
    ...data,
    messages: data.messages.map((m) => (m.id === messageId ? { ...m, ...updates } : m)),
  };
  savePortfolioData(updatedData);
  return updatedData;
}

/**
 * Deletes a message by ID.
 */
export function removeMessage(data: PortfolioData, messageId: string): PortfolioData {
  const updatedData: PortfolioData = {
    ...data,
    messages: data.messages.filter((m) => m.id !== messageId),
  };
  savePortfolioData(updatedData);
  return updatedData;
}

/**
 * Checks admin authentication session.
 */
export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

/**
 * Sets admin authentication session.
 */
export function setAdminSession(auth: boolean): void {
  if (typeof window === 'undefined') return;
  if (auth) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }
}
