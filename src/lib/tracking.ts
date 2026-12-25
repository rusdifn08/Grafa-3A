import { getSessionItem, setSessionItem, UTM_STORAGE_KEY } from './storage';
import type { TrackingEventLog, UTMParams } from '../types/quiz';

declare global {
  interface Window {
    fbq?: (
      command: 'track' | 'trackCustom' | 'init',
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;

export const FUNNEL_MILESTONES = ['PageView', 'ViewContent', 'Lead', 'QuizResultViewed'] as const;

let eventLogs: TrackingEventLog[] = [];
const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export function parseUTMFromSearch(search: string): UTMParams {
  const params = new URLSearchParams(search);
  const utm: UTMParams = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      utm[key] = value;
    }
  }

  return utm;
}

export function getStoredUTMParams(): UTMParams {
  return getSessionItem<UTMParams>(UTM_STORAGE_KEY) ?? {};
}

export function captureUTMParams(): UTMParams {
  if (typeof window === 'undefined') return {};
  const parsed = parseUTMFromSearch(window.location.search);

  if (Object.keys(parsed).length > 0) {
    setSessionItem(UTM_STORAGE_KEY, parsed);
    return parsed;
  }

  return getStoredUTMParams();
}

export function simulateDemoUTMParams(): UTMParams {
  const demoUtm: UTMParams = {
    utm_source: 'instagram',
    utm_medium: 'paid_social',
    utm_campaign: 'kuis_gaya_belajar_2026',
    utm_content: 'demo_debug',
  };
  setSessionItem(UTM_STORAGE_KEY, demoUtm);
  notifyListeners();
  return demoUtm;
}

export function isDebugModeEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('debug') === '1';
}

export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {},
  options?: { isCustom?: boolean },
): TrackingEventLog {
  const isCustom = options?.isCustom ?? false;
  let dispatchedToFbq = false;

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    try {
      window.fbq(isCustom ? 'trackCustom' : 'track', eventName, params);
      dispatchedToFbq = true;
    } catch {
      dispatchedToFbq = false;
    }
  }

  const logEntry: TrackingEventLog = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    eventName,
    isCustom,
    params,
    dispatchedToFbq,
    timestamp: new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };

  eventLogs = [logEntry, ...eventLogs].slice(0, 40);
  notifyListeners();

  return logEntry;
}

export function getTrackingLogs(): TrackingEventLog[] {
  return eventLogs;
}

export function subscribeTrackingLogs(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function clearTrackingLogs(): void {
  eventLogs = [];
  notifyListeners();
}
