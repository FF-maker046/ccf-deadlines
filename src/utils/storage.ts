import type { TimezoneMode } from '../types/venue';

const FAVORITES_KEY = 'ccf_a_favorites_v1';
const THEME_KEY = 'ccf_a_theme_v1';
const TIMEZONE_KEY = 'ccf_a_timezone_v1';

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // 忽略隐私模式下存储受限
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // 忽略异常
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // 忽略异常
  }
}

export function loadTimezoneMode(): TimezoneMode {
  try {
    const raw = localStorage.getItem(TIMEZONE_KEY);
    if (raw === 'local' || raw === 'aoe') return raw;
  } catch {
    // 忽略异常
  }
  return 'local';
}

export function saveTimezoneMode(mode: TimezoneMode): void {
  try {
    localStorage.setItem(TIMEZONE_KEY, mode);
  } catch {
    // 忽略异常
  }
}
