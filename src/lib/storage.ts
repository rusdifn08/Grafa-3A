export const SESSION_STORAGE_KEY = 'belajarpas_session_v1';
export const UTM_STORAGE_KEY = 'belajarpas_utm_v1';

function isSessionStorageAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';
}

export function getSessionItem<T>(key: string): T | null {
  if (!isSessionStorageAvailable()) return null;
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setSessionItem<T>(key: string, value: T): void {
  if (!isSessionStorageAvailable()) return;
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika penyimpanan penuh atau diblokir oleh mode privat browser
  }
}

export function removeSessionItem(key: string): void {
  if (!isSessionStorageAvailable()) return;
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // Abaikan kegagalan hapus storage
  }
}
