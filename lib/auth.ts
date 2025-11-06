'use client';

export interface User {
  id: string;
  email: string;
  name: string;
  credits: number;
  validationsUsed: number;
  plan: string;
  createdAt: string;
}

export const AUTH_STORAGE_KEY = 'zerobounce_user';
export const TOKEN_STORAGE_KEY = 'zerobounce_token';

// Custom event to notify auth state changes
export const AUTH_CHANGE_EVENT = 'authStateChanged';

export function saveAuth(user: User, token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    // Dispatch custom event to notify auth state change
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function getAuth(): { user: User | null; token: string | null } {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem(AUTH_STORAGE_KEY);
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    return {
      user: userStr ? JSON.parse(userStr) : null,
      token
    };
  }
  return { user: null, token: null };
}

export function clearAuth() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    // Dispatch custom event to notify auth state change
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function isAuthenticated(): boolean {
  const { user, token } = getAuth();
  return !!(user && token);
}
