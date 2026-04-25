import { useEffect, useState } from 'react';
import { formatTimer, formatMoney, getMoneySaved, getDayStreak, getHealthScore } from '../utils/calculations';
import { MILESTONES, getMinutesElapsed } from '../utils/milestones';
import StatCard from '../components/StatCard';
import MilestoneCard from '../components/MilestoneCard';
import BottomNav from '../components/BottomNav';

const HABIT_META = {
  vaping:   { emoji: '\u{1F6AC}', label: 'Vaping' },
  smoking:  { emoji: '\u{1F6AD}', label: 'Smoking' },
  alcohol:  { emoji: '\u{1F37A}', label: 'Alcohol' },
  weed:     { emoji: '\u{1F33F}', label: 'Weed' },
  caffeine: { emoji: '\u{2615}',  label: 'Caffeine' },
  porn:     { emoji: '\u{1F51E}', label: 'Porn' },
};

function HealthArc({ score }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(id);
  }, []);

  const r = 34;
  const c = 2 * Math.PI * r;
  const target = c - (Math.max(0, Math.min(100, score)) / 100) * c;
  const offset = mounted ? target : c;

  return (
    <div className="relative w-[90px] h-[90px] flex items-center justify-center">
      <svg width="90" height="90" viewBox="0 0 90 90">
        <defs>
          <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF4500" />
            <stop offset="100%" stopColor="#FF8C00" />
          </linearGradient>
        </defs>
        <circle cx="45" cy="45" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
        <circle
          cx="45" cy="45" r={r}
          stroke="url(#arcGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 45 45)"
          className="arc-progress"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="mono-num text-[22px] font-extrabold text-white leading-none">{score}</div>
        <div className="text-[8px] uppercase tracking-[0.2em]" style={{ color: '#777' }}>score</div>
      </div>
    </div>
  );
}

function TimerCell({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="mono-num text-[40px] font-extrabold leading-none text-white">{value}</div>
      <div className="text-[9px] mt-1 uppercase tracking-[0.22em]" style={{ color: '#777' }}>
        {label}
      </div>
    </div>
  );
}

function SOSButton({ onPress }) {
  const [shaking, setShaking] = useState(false);
  const handleClick = () => {
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      onPress();
    }, 380);
  };
  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative w-32 h-32 rounded-full text-white font-black text-[22px] tracking-[0.18em] animate-pulse-ring ${shaking ? 'animate-shake' : ''}`}
      style={{
        background: 'linear-gradient(135deg, #FF4500, #FF1F00)',
        border: '2px solid rgba(255,255,255,0.15)',
      }}
    >
      SOS
      <span className="block text-[9px] font-medium tracking-wider opacity-80 mt-0.5">
        I&apos;m craving
      </span>
    </button>
  );
}

export default function Dashboard({ user, navigate }) {
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const t = formatTimer(user.quitDate);
  const money = getMoneySaved(user);
  const streak = getDayStreak(user);
  const score = getHealthScore(user);
  const minutes = getMinutesElapsed(user.quitDate);
  const habitMeta = HABIT_META[user.quitting] || { emoji: '\u{2728}', label: user.quitting };
  const showPremiumNudge = streak >= 2 && !user.isPremium;

  return (
    <div className="pb-28">
      {/* Header */}
      <div className="px-5 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {habitMeta.emoji}
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em]" style={{ color: '#777' }}>
              Hey, {user.name}
            </div>
            <div className="text-[14px] font-bold">
              <span style={{ color: '#777' }}>QUITTING </span>
              <span className="text-gradient" style={{ fontWeight: 900 }}>{habitMeta.label.toUpperCase()}</span>
            </div>
          </div>
        </div>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{
            color: '#00FF87',
            background: 'rgba(0, 255, 135, 0.10)',
            border: '1px solid rgba(0, 255, 135, 0.35)',
          }}
        >
          ACTIVE
        </span>
      </div>

      {/* Timer card */}
      <div className="px-5 mt-4">
        <div className="glass-strong p-5 stagger stagger-1">
          <div
            className="text-[10px] uppercase tracking-[0.22em] text-center"
            style={{ color: '#777' }}
          >
            Time clean
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            <TimerCell value={t.days} label="Days" />
            <TimerCell value={t.hrs} label="Hrs" />
            <TimerCell value={t.min} label="Min" />
            <TimerCell value={t.sec} label="Sec" />
          </div>
        </div>
      </div>

      {/* 3 stat cards */}
      <div className="px-5 mt-4 grid grid-cols-3 gap-3">
        <StatCard
          label="Money"
          value={formatMoney(money, { decimals: money < 100 ? 2 : 0, compact: money >= 1000 })}
          icon={'\u{1F4B0}'}
          floatIcon
          accent
          className="stagger stagger-1"
        />
        <StatCard
          label="Streak"
          value={streak}
          sub={streak === 1 ? 'day' : 'days'}
          icon={'\u{1F525}'}
          glow={streak > 0}
          className="stagger stagger-2"
        />
        <div className="glass p-3 flex flex-col items-center justify-center stagger stagger-3">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-1" style={{ color: '#777' }}>
            Health
          </div>
          <HealthArc score={score} />
        </div>
      </div>

      {/* Milestones */}
      <div className="mt-6">
        <div className="px-5 flex items-center justify-between mb-2">
          <div className="text-[11px] uppercase tracking-[0.2em] font-semibold" style={{ color: '#999' }}>
            Health milestones
          </div>
          <div className="text-[10px]" style={{ color: '#777' }}>
            {MILESTONES.filter((m) => minutes >= m.minutes).length}/{MILESTONES.length} unlocked
          </div>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="px-5 flex gap-3 pb-1">
            {MILESTONES.map((m) => (
              <MilestoneCard key={m.id} milestone={m} unlocked={minutes >= m.minutes} />
            ))}
          </div>
        </div>
      </div>

      {/* Premium nudge */}
      {showPremiumNudge && (
        <div className="px-5 mt-5">
          <button
            type="button"
            onClick={() => navigate('paywall')}
            className="w-full glass-strong p-4 flex items-center gap-3 text-left"
            style={{ borderColor: 'rgba(255, 69, 0, 0.35)' }}
          >
            <div className="text-2xl">{'\u{1F451}'}</div>
            <div className="flex-1">
              <div className="text-[14px] font-bold text-white">
                You&apos;re crushing it. Lock it in.
              </div>
              <div className="text-[11px]" style={{ color: '#aaa' }}>
                Unlock premium tools to stay clean for life.
              </div>
            </div>
            <div className="text-[#FF8C00]">→</div>
          </button>
        </div>
      )}

      {/* SOS */}
      <div className="px-5 mt-8 flex flex-col items-center">
        <div className="text-[10px] uppercase tracking-[0.2em] mb-3" style={{ color: '#777' }}>
          Feeling a craving?
        </div>
        <SOSButton onPress={() => navigate('sos')} />
        <button
          type="button"
          onClick={() => navigate('relapse')}
          className="mt-6 text-[12px]"
          style={{ color: '#2a2a2a' }}
        >
          I slipped
        </button>
      </div>

      <BottomNav active="dashboard" onNavigate={navigate} />
    </div>
  );
}
