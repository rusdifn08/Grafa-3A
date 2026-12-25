import { useEffect, useState } from 'react';
import { Activity, Check, ChevronDown, Circle, Copy, Trash2, X } from 'lucide-react';
import {
  clearTrackingLogs,
  FUNNEL_MILESTONES,
  getStoredUTMParams,
  getTrackingLogs,
  isDebugModeEnabled,
  simulateDemoUTMParams,
  subscribeTrackingLogs,
} from '../lib/tracking';
import type { TrackingEventLog, UTMParams } from '../types/quiz';

export function TrackingDebugBadge() {
  const [debugEnabled] = useState(() => isDebugModeEnabled());
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<TrackingEventLog[]>(() => getTrackingLogs());
  const [utm, setUtm] = useState<UTMParams>(() => getStoredUTMParams());

  useEffect(() => {
    if (!debugEnabled) return;

    const sync = () => {
      setLogs(getTrackingLogs());
      setUtm(getStoredUTMParams());
    };

    sync();
    return subscribeTrackingLogs(sync);
  }, [debugEnabled]);

  if (!debugEnabled) return null;

  const utmEntries = Object.entries(utm).filter(([, value]) => Boolean(value));
  const firedEventNames = new Set(logs.map((entry) => entry.eventName));

  const handleCopyJson = async () => {
    const payload = JSON.stringify({ utm, events: logs }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="w-[calc(100vw-32px)] max-w-sm overflow-hidden rounded-xl border border-[#1C1917]/12 bg-white shadow-[0_12px_32px_rgba(28,25,23,0.14)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1C1917] px-4 py-3 text-[#F8F6F1]">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium">
              <Activity className="h-4 w-4 text-[#F8F6F1]/80" strokeWidth={1.5} />
              Debug tracking
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopyJson}
                title="Salin log JSON"
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2 font-mono text-xs text-[#F8F6F1]/80 transition-colors hover:bg-white/10 hover:text-[#F8F6F1]"
              >
                <Copy className="h-4 w-4" strokeWidth={1.5} />
                <span>{copied ? 'Disalin' : 'JSON'}</span>
              </button>
              <button
                type="button"
                onClick={clearTrackingLogs}
                title="Bersihkan log event"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#F8F6F1]/80 transition-colors hover:bg-white/10 hover:text-[#F8F6F1]"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup panel debug"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#F8F6F1]/80 transition-colors hover:bg-white/10 hover:text-[#F8F6F1]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="max-h-80 space-y-4 overflow-y-auto p-4 text-xs">
            {/* Funnel checklist */}
            <div>
              <p className="mb-2 font-medium text-[#1C1917]">Checklist funnel utama</p>
              <div className="grid grid-cols-2 gap-2">
                {FUNNEL_MILESTONES.map((milestone) => {
                  const done = firedEventNames.has(milestone);
                  return (
                    <div
                      key={milestone}
                      className={`flex items-center gap-2 rounded-lg border px-2 py-2 font-mono text-[11px] ${
                        done
                          ? 'border-[#047857]/25 bg-[#F0F9F5] text-[#047857]'
                          : 'border-[#1C1917]/10 bg-[#F8F6F1] text-[#78716C]'
                      }`}
                    >
                      {done ? (
                        <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      )}
                      <span className="truncate">{milestone}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* UTM storage */}
            <div>
              <p className="mb-2 font-medium text-[#1C1917]">UTM tersimpan (sessionStorage)</p>
              {utmEntries.length > 0 ? (
                <div className="space-y-1 rounded-lg bg-[#F3F0E9] p-3 font-mono text-[11px] text-[#57534E]">
                  {utmEntries.map(([key, value]) => (
                    <div key={key} className="break-all">
                      <span className="font-medium text-[#1C1917]">{key}:</span> {value}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 rounded-lg bg-[#F3F0E9] p-3 text-[#57534E]">
                  <p>Belum ada parameter UTM pada sesi ini</p>
                  <button
                    type="button"
                    onClick={() => simulateDemoUTMParams()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1D4ED8]/25 bg-white px-3 py-2 text-xs font-medium text-[#1D4ED8] transition-colors hover:bg-[#F2F6FC]"
                  >
                    <span>Simulasi UTM demo</span>
                  </button>
                </div>
              )}
            </div>

            {/* Event logs */}
            <div>
              <p className="mb-2 font-medium text-[#1C1917]">
                Log event Pixel <span className="font-mono text-[#78716C]">({logs.length})</span>
              </p>
              {logs.length > 0 ? (
                <ul className="space-y-2">
                  {logs.map((entry) => (
                    <li key={entry.id} className="rounded-lg bg-[#F3F0E9] p-3">
                      <div className="flex items-center justify-between gap-2 font-mono">
                        <span className="font-medium text-[#1D4ED8]">{entry.eventName}</span>
                        <span className="text-[11px] tabular-nums text-[#78716C]">
                          {entry.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#57534E]">
                        {entry.isCustom ? 'trackCustom' : 'track'} ·{' '}
                        {entry.dispatchedToFbq ? 'fbq sent' : 'log only'}
                      </p>
                      {Object.keys(entry.params).length > 0 && (
                        <pre className="mt-2 overflow-x-auto rounded bg-white p-2 font-mono text-[11px] text-[#57534E]">
                          {JSON.stringify(entry.params, null, 2)}
                        </pre>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#78716C]">Belum ada event yang tercatat</p>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#1C1917] px-3 py-2 font-mono text-xs font-medium text-[#F8F6F1] shadow-[0_4px_16px_rgba(28,25,23,0.16)] transition-colors hover:bg-[#292524]"
      >
        <Activity className="h-4 w-4 text-[#F8F6F1]/80" strokeWidth={1.5} />
        <span className="tabular-nums">Debug ({logs.length})</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
        />
      </button>
    </div>
  );
}
