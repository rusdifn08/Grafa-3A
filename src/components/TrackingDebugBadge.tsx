import { useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  Circle,
  Copy,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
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
    <div className="fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="w-[calc(100vw-24px)] max-w-sm overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-[#1C1917] px-3.5 py-2.5 text-white">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
              <Activity className="h-3.5 w-3.5 text-[#34D399]" />
              Tracking Debug (?debug=1)
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopyJson}
                title="Salin log JSON"
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold text-white/80 hover:bg-white/10 hover:text-white"
              >
                <Copy className="h-3 w-3" />
                <span>{copied ? 'Disalin' : 'JSON'}</span>
              </button>
              <button
                type="button"
                onClick={clearTrackingLogs}
                title="Bersihkan log event"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white/70 hover:bg-white/10 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup panel debug"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto p-3.5 text-xs">
            {/* Funnel Milestone Checklist */}
            <div className="mb-3">
              <p className="mb-1.5 font-semibold text-[#1C1917]">Checklist Funnel Utama</p>
              <div className="grid grid-cols-2 gap-1.5">
                {FUNNEL_MILESTONES.map((milestone) => {
                  const done = firedEventNames.has(milestone);
                  return (
                    <div
                      key={milestone}
                      className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 font-mono text-[10px] font-semibold ${
                        done
                          ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
                          : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#78716C]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                      ) : (
                        <Circle className="h-3 w-3 shrink-0" />
                      )}
                      <span className="truncate">{milestone}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* UTM Storage */}
            <div className="mb-3">
              <p className="mb-1.5 font-semibold text-[#1C1917]">UTM Tertangkap (sessionStorage)</p>
              {utmEntries.length > 0 ? (
                <div className="space-y-1 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-2.5 font-mono text-[11px] text-[#57534E]">
                  {utmEntries.map(([key, value]) => (
                    <div key={key} className="break-all">
                      <span className="font-semibold text-[#1C1917]">{key}:</span> {value}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-2.5 text-[#57534E]">
                  <p>Belum ada parameter UTM pada sesi ini.</p>
                  <button
                    type="button"
                    onClick={() => simulateDemoUTMParams()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1.5 text-[11px] font-semibold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Simulasi UTM Demo</span>
                  </button>
                </div>
              )}
            </div>

            {/* Event Logs */}
            <div>
              <p className="mb-1.5 font-semibold text-[#1C1917]">
                Log Event Pixel ({logs.length})
              </p>
              {logs.length > 0 ? (
                <ul className="space-y-2">
                  {logs.map((entry) => (
                    <li
                      key={entry.id}
                      className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold text-[#2563EB]">
                          {entry.eventName}
                        </span>
                        <span className="text-[10px] text-[#57534E]">{entry.timestamp}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <span className="rounded bg-[#E7E5E4] px-1.5 py-0.5 text-[10px] font-medium text-[#1C1917]">
                          {entry.isCustom ? 'trackCustom' : 'track'}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                            entry.dispatchedToFbq
                              ? 'bg-[#D1FAE5] text-[#047857]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {entry.dispatchedToFbq ? 'fbq sent' : 'log only'}
                        </span>
                      </div>
                      {Object.keys(entry.params).length > 0 && (
                        <pre className="mt-1.5 overflow-x-auto rounded bg-white p-1.5 font-mono text-[10px] text-[#57534E]">
                          {JSON.stringify(entry.params, null, 2)}
                        </pre>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#57534E]">Belum ada event yang tercatat.</p>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#1C1917] px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-[#292524]"
      >
        <Activity className="h-3.5 w-3.5 text-[#34D399]" />
        <span>Debug ({logs.length})</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
    </div>
  );
}
