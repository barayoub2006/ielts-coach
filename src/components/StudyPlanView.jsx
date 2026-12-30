import React, { useState } from 'react';
import { CheckCircle2, Clock, ArrowRight, Zap, Filter, CalendarDays } from 'lucide-react';
import { CURRICULUM_40, PHASES } from '../data/curriculum40.js';

export default function StudyPlanView({ state, updateState, onNavigate }) {
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [expandedDay, setExpandedDay] = useState(state.profile.currentDay || 1);
  const isMaintenance = state.profile.mode === 'maintenance';

  const days = selectedPhase === 'all'
    ? CURRICULUM_40
    : CURRICULUM_40.filter((d) => d.phase === Number(selectedPhase));

  const completedCount = Object.values(state.completedDays || {}).filter(Boolean).length;

  const toggleComplete = (dayNum) => {
    updateState((s) => ({
      ...s,
      completedDays: { ...s.completedDays, [dayNum]: !s.completedDays?.[dayNum] },
    }));
  };

  const setActiveDay = (dayNum) => {
    updateState((s) => ({
      ...s,
      profile: { ...s.profile, currentDay: dayNum },
    }));
    onNavigate('dashboard');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">40-Day IELTS Roadmap</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Strictly capped at <strong>120 min/day</strong> (or <strong>15 min</strong> Maintenance Mode). {completedCount}/40 days completed.
          </p>
        </div>
        <button
          onClick={() =>
            updateState((s) => ({
              ...s,
              profile: { ...s.profile, mode: isMaintenance ? 'normal' : 'maintenance' },
            }))
          }
          className={isMaintenance ? 'btn-primary bg-amber-500 hover:bg-amber-600' : 'btn-secondary'}
        >
          <Zap className="h-4 w-4" />
          {isMaintenance ? 'Maintenance Mode ON (15m)' : 'Switch to 15m Maintenance'}
        </button>
      </div>

      {/* Phase Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PHASES.map((p) => {
          const pDays = CURRICULUM_40.filter((d) => d.phase === p.id);
          const pDone = pDays.filter((d) => state.completedDays?.[d.day]).length;
          const active = String(selectedPhase) === String(p.id);
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPhase(active ? 'all' : p.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-brand-500 bg-brand-50/70 ring-2 ring-brand-500/20 dark:bg-brand-950/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className={`inline-block rounded-lg bg-gradient-to-r px-2.5 py-0.5 text-[11px] font-bold text-white ${p.color}`}>
                {p.range}
              </div>
              <div className="mt-2 text-sm font-bold">{p.title}</div>
              {state.profile.bilingual && (
                <div dir="rtl" className="mt-1 font-ar text-[11px] text-slate-500 dark:text-slate-400">
                  {p.arTitle}
                </div>
              )}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(pDone / 10) * 100}%` }} />
              </div>
              <div className="mt-1 text-[11px] font-semibold text-slate-500">{pDone}/10 done</div>
            </button>
          );
        })}
      </div>

      {/* Filter Indicator */}
      {selectedPhase !== 'all' && (
        <button onClick={() => setSelectedPhase('all')} className="btn-secondary text-xs">
          <Filter className="h-3.5 w-3.5" /> Show all 40 days
        </button>
      )}

      {/* Days List */}
      <div className="space-y-3">
        {days.map((d) => {
          const done = !!state.completedDays?.[d.day];
          const isCurrent = state.profile.currentDay === d.day;
          const isOpen = expandedDay === d.day;
          const totalMin = d.blocks.reduce((sum, b) => sum + b.min, 0);

          return (
            <div
              key={d.day}
              className={`card overflow-hidden transition ${
                isCurrent ? 'border-brand-500 ring-2 ring-brand-500/20' : ''
              } ${done ? 'opacity-90' : ''}`}
            >
              <div className="flex items-center gap-3 p-4">
                <button
                  onClick={() => toggleComplete(d.day)}
                  className="shrink-0"
                  title="Mark day complete"
                >
                  <CheckCircle2
                    className={`h-6 w-6 transition ${done ? 'text-emerald-500' : 'text-slate-300 hover:text-brand-500 dark:text-slate-700'}`}
                  />
                </button>
                <button
                  onClick={() => setExpandedDay(isOpen ? null : d.day)}
                  className="flex flex-1 flex-col text-left sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold uppercase text-brand-600 dark:text-brand-400">
                        Day {d.day}
                      </span>
                      {isCurrent && <span className="badge bg-brand-600 text-white">Today</span>}
                      <span className={`text-sm font-bold ${done ? 'line-through opacity-75' : ''}`}>
                        {d.focus}
                      </span>
                    </div>
                    {state.profile.bilingual && (
                      <div dir="rtl" className="mt-0.5 font-ar text-xs text-slate-500 dark:text-slate-400">
                        {d.arFocus}
                      </div>
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 sm:mt-0">
                    <Clock className="h-3.5 w-3.5" />
                    {isMaintenance ? '15 min' : `${totalMin} min`}
                  </div>
                </button>
              </div>

              {isOpen && (
                <div className="border-t border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Resources: <span className="text-slate-800 dark:text-slate-200">{d.resource}</span>
                  </div>

                  {isMaintenance ? (
                    <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
                      <strong>15-min Mode:</strong> {d.maintenance}
                    </div>
                  ) : (
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {d.blocks.map((b, i) => (
                        <button
                          key={i}
                          onClick={() => onNavigate(b.tab)}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-400 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <span className="font-medium">{b.label}</span>
                          <span className="ml-2 shrink-0 font-bold text-brand-600 dark:text-brand-400">{b.min}m</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 rounded-xl bg-white p-3 text-xs dark:bg-slate-900">
                    <strong className="text-emerald-600 dark:text-emerald-400">Deliverable:</strong> {d.deliverable}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => setActiveDay(d.day)} className="btn-primary text-xs">
                      <CalendarDays className="h-3.5 w-3.5" /> Set as Today
                    </button>
                    <button onClick={() => onNavigate(d.targetTab)} className="btn-secondary text-xs">
                      Open Primary Lab <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
