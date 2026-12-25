import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clearTrackingLogs,
  getTrackingLogs,
  parseUTMFromSearch,
  subscribeTrackingLogs,
  trackEvent,
} from './tracking';

describe('parseUTMFromSearch', () => {
  it('extracts standard UTM parameters and ignores debug flag', () => {
    const utm = parseUTMFromSearch(
      '?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_gaya_belajar_2026&utm_content=reel_v1&debug=1',
    );

    expect(utm).toEqual({
      utm_source: 'instagram',
      utm_medium: 'paid_social',
      utm_campaign: 'kuis_gaya_belajar_2026',
      utm_content: 'reel_v1',
    });
  });

  it('returns only non-empty UTM parameters', () => {
    const utm = parseUTMFromSearch('?utm_source=whatsapp&utm_campaign=%20%20');
    expect(utm).toEqual({ utm_source: 'whatsapp' });
  });

  it('returns an empty object when search string has no UTM params', () => {
    expect(parseUTMFromSearch('')).toEqual({});
    expect(parseUTMFromSearch('?foo=bar')).toEqual({});
  });
});

describe('trackEvent', () => {
  afterEach(() => {
    clearTrackingLogs();
    vi.unstubAllGlobals();
  });

  it('logs events safely without throwing when window.fbq is missing (AdBlocker)', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeTrackingLogs(listener);

    const entry = trackEvent('PageView', { utm_source: 'instagram' });

    expect(entry.eventName).toBe('PageView');
    expect(entry.dispatchedToFbq).toBe(false);
    expect(entry.isCustom).toBe(false);
    expect(getTrackingLogs()).toHaveLength(1);
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
  });

  it('dispatches standard track and trackCustom when window.fbq is available', () => {
    const fbqMock = vi.fn();
    vi.stubGlobal('window', { fbq: fbqMock });

    const standardEntry = trackEvent('Lead', { content_name: 'BelajarPas Lead Form' });
    const customEntry = trackEvent(
      'QuizResultViewed',
      { primary_style: 'visual' },
      { isCustom: true },
    );

    expect(standardEntry.dispatchedToFbq).toBe(true);
    expect(customEntry.dispatchedToFbq).toBe(true);
    expect(fbqMock).toHaveBeenNthCalledWith(1, 'track', 'Lead', {
      content_name: 'BelajarPas Lead Form',
    });
    expect(fbqMock).toHaveBeenNthCalledWith(2, 'trackCustom', 'QuizResultViewed', {
      primary_style: 'visual',
    });
  });
});
