import React, { useState } from 'react';
import {
  Cloud, Download, Upload, RefreshCw, Smartphone, Trash2, CheckCircle2, AlertTriangle, Moon, Sun
} from 'lucide-react';
import {
  loadSyncConfig, saveSyncConfig, clearSyncConfig, createSyncGist, pushSyncGist, pullSyncGist
} from '../utils/sync.js';
import { mergeStates, resetAllState } from '../utils/storage.js';

export default function SyncSettings({ state, setStateDirect, updateState, onSyncStatus }) {
  const [cfg, setCfg] = useState(() => loadSyncConfig());
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null); // { ok, text }

  const saveCfgLocal = (next) => {
    setCfg(next);
    saveSyncConfig(next);
  };

  const handleCreateGist = async () => {
    if (!cfg.token.trim()) return setMsg({ ok: false, text: 'Enter your GitHub Personal Access Token (gist scope) first.' });
    setBusy(true);
    setMsg(null);
    try {
      const id = await createSyncGist(cfg.token, state);
      const next = { ...cfg, gistId: id, lastSyncAt: new Date().toISOString(), autoSync: true };
      saveCfgLocal(next);
      onSyncStatus?.('Cloud Synced ✓');
      setMsg({ ok: true, text: `Created private sync Gist! Copy this Gist ID to your phone: ${id}` });
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleSyncNow = async () => {
    if (!cfg.token.trim() || !cfg.gistId.trim()) {
      return setMsg({ ok: false, text: 'Token and Gist ID are both required.' });
    }
    setBusy(true);
    setMsg(null);
    try {
      const remote = await pullSyncGist(cfg.token, cfg.gistId);
      const merged = mergeStates(state, remote);
      setStateDirect(merged);
      const ts = await pushSyncGist(cfg.token, cfg.gistId, merged);
      saveCfgLocal({ ...cfg, lastSyncAt: ts });
      onSyncStatus?.('Cloud Synced ✓');
      setMsg({ ok: true, text: `Synced successfully! Both Phone & PC now match (${new Date(ts).toLocaleTimeString()}).` });
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const merged = mergeStates(state, parsed);
        setStateDirect(merged);
        setMsg({ ok: true, text: 'Backup imported and merged with your progress!' });
      } catch {
        setMsg({ ok: false, text: 'Invalid JSON backup file.' });
      }
    };
    reader.readAsText(file);
  };

  const disconnect = () => {
    clearSyncConfig();
    setCfg({ token: '', gistId: '', lastSyncAt: null, autoSync: false });
    onSyncStatus?.('Local Save Active');
    setMsg({ ok: true, text: 'Disconnected cloud sync on this device.' });
  };

  const hardReset = () => {
    if (!confirm('Reset ALL progress, essays, scores, and error log on this device?')) return;
    const fresh = resetAllState();
    setStateDirect(fresh);
    setMsg({ ok: true, text: 'All local data cleared.' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Sync (Phone ↔ PC) & Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Keep today’s phone progress synced automatically with your PC tomorrow — 100% free with private GitHub Gist or JSON backup.
        </p>
      </div>

      {/* Cloud Sync Card */}
      <div className="card space-y-4 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-base font-extrabold">
          <Cloud className="h-5 w-5 text-brand-500" />
          GitHub Gist Cloud Sync (Private & Free)
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
          <strong>How to connect Phone + PC in 60 seconds:</strong>
          <ol className="mt-1.5 list-decimal space-y-1 pl-4">
            <li>On GitHub: <em>Settings → Developer settings → Tokens (classic)</em> → create a token with ONLY the <strong><code>gist</code></strong> checkbox.</li>
            <li>Paste the token below (it stays ONLY in your browser — never sent anywhere except GitHub API).</li>
            <li>On your <strong>first device</strong>, click <strong>Create New Sync Gist</strong> → copy the <strong>Gist ID</strong>.</li>
            <li>On your <strong>phone/PC</strong>, paste the same Token + Gist ID and click <strong>Sync Now</strong>!</li>
          </ol>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold">GitHub Token (gist scope)</label>
            <input
              type="password"
              value={cfg.token}
              onChange={(e) => saveCfgLocal({ ...cfg, token: e.target.value })}
              placeholder="ghp_xxxxxxxxxxxx"
              className="input-field font-mono"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Sync Gist ID (same on Phone & PC)</label>
            <input
              type="text"
              value={cfg.gistId}
              onChange={(e) => saveCfgLocal({ ...cfg, gistId: e.target.value })}
              placeholder="Leave empty to create new"
              className="input-field font-mono"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            checked={!!cfg.autoSync}
            onChange={(e) => saveCfgLocal({ ...cfg, autoSync: e.target.checked })}
          />
          Auto-sync when opening the app
        </label>

        <div className="flex flex-wrap gap-2">
          {!cfg.gistId && (
            <button onClick={handleCreateGist} disabled={busy} className="btn-primary text-xs">
              <Cloud className="h-4 w-4" /> Create New Sync Gist
            </button>
          )}
          <button onClick={handleSyncNow} disabled={busy || !cfg.gistId} className="btn-primary text-xs">
            <RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin' : ''}`} /> Sync Now (Pull + Merge + Push)
          </button>
          {cfg.token && (
            <button onClick={disconnect} className="btn-secondary text-xs">Disconnect</button>
          )}
        </div>

        {cfg.lastSyncAt && (
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
            Last synced: {new Date(cfg.lastSyncAt).toLocaleString()}
          </div>
        )}

        {msg && (
          <div className={`flex items-start gap-2 rounded-xl p-3 text-xs ${msg.ok ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200'}`}>
            {msg.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
            <span className="break-all">{msg.text}</span>
          </div>
        )}
      </div>

      {/* Offline JSON Backup */}
      <div className="card space-y-3 p-5">
        <div className="text-base font-bold">Instant Backup File (No Token Needed)</div>
        <div className="flex flex-wrap gap-2">
          <button onClick={exportJson} className="btn-secondary text-xs">
            <Download className="h-4 w-4" /> Export Progress (.json)
          </button>
          <label className="btn-secondary cursor-pointer text-xs">
            <Upload className="h-4 w-4" /> Import & Merge (.json)
            <input type="file" accept="application/json" onChange={importJson} className="hidden" />
          </label>
        </div>
      </div>

      {/* Install on Phone */}
      <div className="card space-y-2 p-5">
        <div className="flex items-center gap-2 text-base font-bold">
          <Smartphone className="h-5 w-5 text-emerald-500" /> Install as App on Your Phone
        </div>
        <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
          <li>• <strong>Android (Chrome):</strong> Open link → tap ⋮ menu → <strong>“Add to Home screen” / “Install app”</strong>.</li>
          <li>• <strong>iPhone (Safari):</strong> Open link → tap Share (↑) → <strong>“Add to Home Screen”</strong>.</li>
        </ul>
      </div>

      {/* Profile & Preferences */}
      <div className="card space-y-4 p-5">
        <div className="text-base font-bold">Profile & Study Preferences</div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold">Exam Date</label>
            <input
              type="date"
              value={state.profile.targetDate}
              onChange={(e) => updateState((s) => ({ ...s, profile: { ...s.profile, targetDate: e.target.value } }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Baseline Band</label>
            <input
              type="number"
              step="0.5"
              min="1"
              max="9"
              value={state.profile.baselineBand}
              onChange={(e) => updateState((s) => ({ ...s, profile: { ...s.profile, baselineBand: Number(e.target.value) } }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold">Target Band</label>
            <input
              type="number"
              step="0.5"
              min="4"
              max="9"
              value={state.profile.targetBand}
              onChange={(e) => updateState((s) => ({ ...s, profile: { ...s.profile, targetBand: Number(e.target.value) } }))}
              className="input-field"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => updateState((s) => ({ ...s, profile: { ...s.profile, theme: s.profile.theme === 'dark' ? 'light' : 'dark' } }))}
            className="btn-secondary text-xs"
          >
            {state.profile.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Theme: {state.profile.theme === 'dark' ? 'Dark' : 'Light'}
          </button>
          <button
            onClick={() => updateState((s) => ({ ...s, profile: { ...s.profile, bilingual: !s.profile.bilingual } }))}
            className="btn-secondary text-xs"
          >
            Arabic Helper Notes: {state.profile.bilingual ? 'ON (EN + عربي)' : 'OFF (English Only)'}
          </button>
          <button onClick={hardReset} className="btn-danger text-xs">
            <Trash2 className="h-4 w-4" /> Reset Local Data
          </button>
        </div>
      </div>
    </div>
  );
}
