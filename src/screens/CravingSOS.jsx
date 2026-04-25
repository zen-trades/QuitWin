import { useEffect, useRef, useState } from 'react';
import { updateUser, getUser } from '../utils/storage';
import BreathingAnimation from '../components/BreathingAnimation';

const TOTAL = 180;

function fmt(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function ToolCard({ icon, title, sub, onClick, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass p-4 text-left flex flex-col gap-1 transition-transform active:scale-[0.98]"
      style={{
        borderColor: active ? 'rgba(255, 69, 0, 0.55)' : 'rgba(255,255,255,0.07)',
        boxShadow: active ? '0 0 22px rgba(255, 69, 0, 0.25)' : 'none',
      }}
    >
      <div className="text-2xl">{icon}</div>
      <div className="text-[14px] font-bold text-white leading-tight">{title}</div>
      <div className="text-[11px]" style={{ color: '#999' }}>{sub}</div>
    </button>
  );
}

function WaterPanel({ onDone }) {
  return (
    <div className="flex flex-col items-center gap-4 py-6">
      <div className="text-6xl">{'\u{1F4A7}'}</div>
      <div className="text-[16px] font-bold text-white text-center px-6">
        Drink a full glass. Slowly.
      </div>
      <div className="text-[12px] text-center px-6" style={{ color: '#aaa' }}>
        Cravings often mimic thirst. Hydration calms the nervous system in under a minute.
      </div>
      <button
        type="button"
        onClick={onDone}
        className="mt-2 px-6 py-3 rounded-2xl font-bold text-white"
        style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}
      >
        Mark as Done
      </button>
    </div>
  );
}

function WalkPanel({ onDone }) {
  const [seconds, setSeconds] = useState(60);
  useEffect(() => {
    if (seconds <= 0) {
      onDone();
      return undefined;
    }
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds, onDone]);
  return (
    <div className="flex flex-col items-center gap-3 py-6">
      <div className="text-6xl">{'\u{1F6B6}'}</div>
      <div className="text-[16px] font-bold text-white text-center px-6">
        Step away. Move your body.
      </div>
      <div className="mono-num text-5xl font-extrabold text-gradient leading-none">
        {seconds}
      </div>
      <div className="text-[11px]" style={{ color: '#777' }}>seconds left</div>
    </div>
  );
}

function Celebration({ user }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="text-7xl animate-flame-flicker">{'\u{1F525}'}</div>
      <h1 className="mt-5 text-[36px] font-black text-gradient leading-tight">
        Craving Defeated!
      </h1>
      <p className="mt-3 text-[15px]" style={{ color: '#bbb' }}>
        That&apos;s another one in the bag, {user.name}.
      </p>
      <div className="mt-6 px-5 py-3 rounded-full" style={{
        background: 'rgba(0, 255, 135, 0.10)',
        border: '1px solid rgba(0, 255, 135, 0.35)',
        color: '#00FF87',
        fontWeight: 700,
      }}>
        +10 points earned {'\u{1F525}'}
      </div>
    </div>
  );
}

export default function CravingSOS({ user, navigate, refreshUser }) {
  const [seconds, setSeconds] = useState(TOTAL);
  const [activeTool, setActiveTool] = useState(null);
  const [done, setDone] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (seconds <= 0) {
      if (!completedRef.current) {
        completedRef.current = true;
        const current = getUser() ?? user;
        updateUser({ cravingsDefeated: (current.cravingsDefeated || 0) + 1 });
        refreshUser();
        setDone(true);
      }
      return undefined;
    }
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds, user, refreshUser]);

  useEffect(() => {
    if (!done) return undefined;
    const id = setTimeout(() => navigate('dashboard'), 2800);
    return () => clearTimeout(id);
  }, [done, navigate]);

  if (done) return <Celebration user={user} />;

  const elapsed = TOTAL - seconds;
  const pct = (elapsed / TOTAL) * 100;
  const fillColor = `linear-gradient(90deg, #FF4500 0%, ${pct > 70 ? '#00FF87' : '#FF8C00'} 100%)`;

  return (
    <div className="pb-10 min-h-screen">
      <div className="px-5 pt-5 flex items-center justify-between">
        <button type="button" onClick={() => navigate('dashboard')} className="text-[13px]" style={{ color: '#888' }}>
          ← Back
        </button>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: '#FF8C00' }}>
          SOS
        </span>
        <span className="text-[10px]" style={{ color: '#777' }}>
          3 min reset
        </span>
      </div>

      <div className="px-5 mt-6 text-center">
        <div className="text-[12px] uppercase tracking-[0.22em]" style={{ color: '#777' }}>
          You can do this
        </div>
        <div className="mono-num text-[64px] font-black text-gradient leading-none mt-1">
          {fmt(seconds)}
        </div>
        <div className="text-[13px] mt-2" style={{ color: '#aaa' }}>
          Cravings pass in 3 minutes. Just ride this wave.
        </div>
      </div>

      <div className="px-5 mt-5">
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-[width] duration-700"
            style={{ width: `${pct}%`, background: fillColor }}
          />
        </div>
      </div>

      <div className="px-5 mt-7">
        <div className="text-[10px] uppercase tracking-[0.2em] mb-3" style={{ color: '#777' }}>
          Distract & defeat
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ToolCard
            icon={'\u{1F9D8}'}
            title="4-7-8 Breathing"
            sub="Reset your nervous system"
            onClick={() => setActiveTool(activeTool === 'breathe' ? null : 'breathe')}
            active={activeTool === 'breathe'}
          />
          <ToolCard
            icon={'\u{1F4A7}'}
            title="Drink Water"
            sub="Hydrate to calm down"
            onClick={() => setActiveTool(activeTool === 'water' ? null : 'water')}
            active={activeTool === 'water'}
          />
          <ToolCard
            icon={'\u{1F6B6}'}
            title="Take a Walk"
            sub="60 seconds of movement"
            onClick={() => setActiveTool(activeTool === 'walk' ? null : 'walk')}
            active={activeTool === 'walk'}
          />
          <ToolCard
            icon={'\u{1F4DE}'}
            title="Call Someone"
            sub="Reach out — fast"
            onClick={() => window.location.assign('tel:')}
          />
        </div>
      </div>

      {activeTool && (
        <div className="px-5 mt-5">
          <div className="glass-strong p-4">
            {activeTool === 'breathe' && <BreathingAnimation />}
            {activeTool === 'water'   && <WaterPanel onDone={() => setActiveTool(null)} />}
            {activeTool === 'walk'    && <WalkPanel onDone={() => setActiveTool(null)} />}
          </div>
        </div>
      )}
    </div>
  );
}
