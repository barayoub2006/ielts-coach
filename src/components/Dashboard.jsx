import React, { useEffect, useState } from 'react';
import {
  Play, Pause, RotateCcw, Flame, Target, Calendar, Clock, CheckCircle2,
  ArrowRight, Zap, ShieldAlert, BookOpen, Headphones, PenTool, Mic, Award
} from 'lucide-react';
import { CURRICULUM_40 } from '../data/curriculum40.js';
import { daysUntil, todayKey } from '../utils/storage.js';
import { roundIeltsOverall, listeningRawToBand, academicReadingRawToBand } from '../utils/scoring.js';

export default function Dashboard({ state, updateState, onNavigate, syncStatus }) {
  const { profile, completedDays, dayTasksDone } = state;
  const currentDay = Math.min(40, Math.max(1, profile.currentDay || 1));
  const dayPlan = CURRICULUM_40[currentDay - 1];
  const isMaintenance = profile.mode === 'maintenance';
  const maxSeconds = isMaintenance ? 15 * 60 : 120 * 60;

  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        if (next % 60 === 0) {
          const tKey = todayKey();
          updateState((s) => ({
            ...s,
            profile: {
              ...s.profile,
              dailyMinutesLogged: {
                ...s.profile.dailyMinutesLogged,
                [tKey]: (s.profile.dailyMinutesLogged?.[tKey] || 0) + 1,
              },
            },
          }));
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const completedCount = Object.values(completedDays || {}).filter(Boolean).length;
  const daysLeft = daysUntil(profile.targetDate || '2027-02-19');
  const todayMinutes = profile.dailyMinutesLogged?.[todayKey()] || 0;

  // Compute current estimated band averages from tracker + app attempts
  const lBands = [
    ...(state.listeningAttempts || []).map((a) => a.band),
    ...Object.values(state.cambridgeTracker || {})
      .filter((c) => typeof c.L === 'number' && c.L >= 0 && c.L <= 40)
      .map((c) => (c.L > 9 ? listeningRawToBand(c.L) : c.L)),
  ].filter(Boolean);
  const rBands = [
    ...(state.readingAttempts || []).map((a) => a.band),
    ...Object.values(state.cambridgeTracker || {})
      .filter((c) => typeof c.R === 'number' && c.R >= 0 && c.R <= 40)
      .map((c) => (c.R > 9 ? academicReadingRawToBand(c.R) : c.R)),
  ].filter(Boolean);
  const wBands = (state.writingSubmissions || []).map((w) => w.scores?.overall).filter(Boolean);
  const sBands = (state.speakingSessions || []).map((s) => s.scores?.overallPartial).filter(Boolean);

  const avg = (arr) => (arr.length ? roundIeltsOverall([arr.reduce((a, b) => a + b, 0) / arr.length]) : null);
  const estL = avg(lBands);
  const estR = avg(rBands);
  const estW = avg(wBands);
  const estS = avg(sBands);
  const overallEst = roundIeltsOverall([estL, estR, estW, estS].filter(Boolean));

  const formatTimer = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h > 0 ? `${String(h).padStart(2, '0')}:` : ''}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const remaining = Math.max(0, maxSeconds - elapsedSec);
  const pctTimer = Math.min(100, (elapsedSec / maxSeconds) * 100);

  const toggleDayTask = (idx) => {
    const key = `${currentDay}-${idx}`;
    updateState((s) => ({
      ...s,
      dayTasksDone: { ...s.dayTasksDone, [key]: !s.dayTasksDone?.[key] },
    }));
  };

  const completeToday = () => {
    const today = todayKey();
    updateState((s) => {
      const nextDone = !s.completedDays?.[currentDay];
      const nextStreak = nextDone
        ? s.streak?.lastDate === today
          ? s.streak
          : { count: (s.streak?.count || 0) + 1, lastDate: today }
        : s.streak;
      return {
        ...s,
        completedDays: { ...s.completedDays, [currentDay]: nextDone },
        profile: {
          ...s.profile,
          currentDay: nextDone && currentDay < 40 ? currentDay + 1 : currentDay,
        },
        streak: nextStreak,
      };
    });
  };

  const totalStrategies = 42;
  const masteredCount = Object.values(state.masteredStrategies || {}).filter(Boolean).length;
  const vocabCount = Object.values(state.vocabLearned || {}).filter(Boolean).length;
  const spellCount = Object.values(state.spellingMastered || {}).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-700 p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-20 h-48 w-48 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Calendar className="h-3.5 w-3.5 text-emerald-300" />
                {daysLeft} days to {profile.targetDate}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Flame className="h-3.5 w-3.5" />
                Streak: {state.streak?.count || 0} days
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-100">
                {syncStatus || 'Local Save Active'}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Day {currentDay} / 40 — <span className="text-indigo-200">{dayPlan.focus}</span>
            </h1>
            {profile.bilingual && (
              <p dir="rtl" className="font-ar text-sm text-indigo-100/90 sm:text-base">
                {dayPlan.arFocus}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => updateState((s) => ({ ...s, profile: { ...s.profile, mode: 'normal' } }))}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  !isMaintenance ? 'bg-white text-slate-900 shadow' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Normal Mode (120m max)
              </button>
              <button
                onClick={() => updateState((s) => ({ ...s, profile: { ...s.profile, mode: 'maintenance' } }))}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isMaintenance ? 'bg-amber-400 text-slate-950 shadow' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                Exam/Maintenance (15m)
              </button>
            </div>
          </div>

          {/* Daily Session Timer */}
          <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {isMaintenance ? '15-Min Cap' : '120-Min Daily Cap'}
              </span>
              <span>Today: {todayMinutes}m</span>
            </div>
            <div className="mt-2 font-mono text-3xl font-extrabold tracking-tight">
              {formatTimer(remaining)}
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className={`h-full rounded-full transition-all ${elapsedSec >= maxSeconds ? 'bg-rose-400' : 'bg-emerald-400'}`}
                style={{ width: `${pctTimer}%` }}
              />
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setTimerRunning((r) => !r)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Pause' : 'Start Session'}
              </button>
              <button
                onClick={() => {
                  setTimerRunning(false);
                  setElapsedSec(0);
                }}
                className="rounded-xl bg-white/15 p-2 text-white hover:bg-white/25"
                title="Reset timer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Strict Examiner Callout */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 p-4 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="text-xs leading-relaxed sm:text-sm">
          <span className="font-bold">Strict Coach Reality Check:</span> Baseline{' '}
          <span className="font-bold">{profile.baselineBand}</span> → Milestone{' '}
          <span className="font-bold">5.5–6.0</span> → Target{' '}
          <span className="font-bold">{profile.targetBand}+</span>. No inflated scores here. Use{' '}
          <span className="font-semibold">Cambridge 15–20</span> locally inside the Listening/Reading tabs (skip outdated 01–08 and incomplete 11/12/14 audio).
          {profile.bilingual && (
            <span dir="rtl" className="mt-1 block font-ar text-xs opacity-90">
              ملاحظة: ركّز يومياً على الأساس (Grammar + Spelling + Collocations) بالتوازي مع تدريب Cambridge 15–20 باش يطلع مستواك في اللغة والامتحان مع بعض.
            </span>
          )}
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: 'Est. Overall Band', value: overallEst ? overallEst.toFixed(1) : profile.baselineBand.toFixed(1), sub: overallEst ? 'From your logged tests' : 'Baseline (no mocks yet)', color: 'text-brand-600 dark:text-brand-400', icon: Target },
          { label: '40-Day Progress', value: `${completedCount}/40`, sub: `${Math.round((completedCount / 40) * 100)}% completed`, color: 'text-emerald-600 dark:text-emerald-400', icon: CheckCircle2 },
          { label: '42 Question Types', value: `${masteredCount}/${totalStrategies}`, sub: 'Strategies mastered', color: 'text-purple-600 dark:text-purple-400', icon: BookOpen },
          { label: 'Vocab & Spelling', value: `${vocabCount} · ${spellCount}`, sub: '48 phrases · 40 spellings', color: 'text-amber-600 dark:text-amber-400', icon: Award },
        ].map((kpi) => (
          <div key={kpi.label} className="card p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{kpi.label}</span>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </div>
            <div className={`mt-2 text-2xl font-extrabold ${kpi.color}`}>{kpi.value}</div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* 4 Skills Band Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { skill: 'Listening', band: estL, count: lBands.length, tab: 'listening', icon: Headphones, accent: 'bg-sky-500' },
          { skill: 'Reading', band: estR, count: rBands.length, tab: 'reading', icon: BookOpen, accent: 'bg-indigo-500' },
          { skill: 'Writing', band: estW, count: wBands.length, tab: 'writing', icon: PenTool, accent: 'bg-amber-500' },
          { skill: 'Speaking', band: estS, count: sBands.length, tab: 'speaking', icon: Mic, accent: 'bg-emerald-500' },
        ].map((s) => (
          <button
            key={s.skill}
            onClick={() => onNavigate(s.tab)}
            className="card group flex flex-col justify-between p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${s.accent} text-white`}>
                  <s.icon className="h-4 w-4" />
                </span>
                {s.skill}
              </span>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                {s.band ? s.band.toFixed(1) : '—'}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{s.count} session(s)</span>
              <span className="inline-flex items-center gap-1 font-semibold text-brand-600 group-hover:translate-x-0.5 dark:text-brand-400">
                Open <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Today's Exact Prescription */}
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <span className="badge bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
              {isMaintenance ? '15-MIN MAINTENANCE MODE' : 'EXACT 2-HOUR PRESCRIPTION'}
            </span>
            <h2 className="mt-2 text-lg font-bold">Today’s Mission — Day {currentDay} / 40</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Resource: {dayPlan.resource}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onNavigate('plan')} className="btn-secondary text-xs">
              View All 40 Days
            </button>
            <button onClick={completeToday} className="btn-primary text-xs">
              <CheckCircle2 className="h-4 w-4" />
              {completedDays?.[currentDay] ? 'Completed ✓' : 'Complete & Next Day'}
            </button>
          </div>
        </div>

        {isMaintenance ? (
          <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-950/30">
            <div className="text-sm font-bold text-amber-800 dark:text-amber-300">Compressed 15-Minute Drill:</div>
            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{dayPlan.maintenance}</p>
            <button onClick={() => onNavigate(dayPlan.targetTab)} className="btn-primary mt-3 text-xs">
              Launch Micro-Drill <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            {dayPlan.blocks.map((b, idx) => {
              const done = !!dayTasksDone?.[`${currentDay}-${idx}`];
              return (
                <div
                  key={idx}
                  className={`flex flex-col justify-between gap-2 rounded-xl border p-3.5 transition sm:flex-row sm:items-center ${
                    done
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/60 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/40'
                  }`}
                >
                  <button
                    onClick={() => toggleDayTask(idx)}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`}
                    />
                    <div>
                      <div className={`text-sm font-semibold ${done ? 'line-through opacity-70' : ''}`}>
                        {b.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Timer block: {b.min} min</div>
                    </div>
                  </button>
                  <button onClick={() => onNavigate(b.tab)} className="btn-secondary shrink-0 px-3 py-1.5 text-xs">
                    Open Lab <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
            <div className="mt-3 rounded-xl bg-slate-100 p-3.5 text-xs dark:bg-slate-800/70">
              <span className="font-bold text-slate-900 dark:text-white">Deliverable to unlock Day {Math.min(40, currentDay + 1)}:</span>{' '}
              <span className="text-slate-700 dark:text-slate-300">{dayPlan.deliverable}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
