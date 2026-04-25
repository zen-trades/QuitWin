import { useState } from 'react';
import { updateUser, getUser } from '../utils/storage';
import { formatMoney, getDayStreak, getMoneySaved } from '../utils/calculations';

const HABIT_LABEL = {
  vaping: 'vaping',
  smoking: 'smoking',
  alcohol: 'alcohol',
  weed: 'weed',
  caffeine: 'caffeine',
  porn: 'porn',
};

export default function Relapse({ user, navigate, refreshUser }) {
  const [stage, setStage] = useState('compassionate');

  const streak = getDayStreak(user);
  const money = getMoneySaved(user);
  const habitLabel = HABIT_LABEL[user.quitting] || user.quitting;

  const reset = () => {
    const current = getUser() ?? user;
    updateUser({
      quitDate: new Date().toISOString(),
      longestStreak: Math.max(current.longestStreak || 0, streak),
      streakDays: 0,
    });
    refreshUser();
    setStage('reset');
  };

  if (stage === 'reset') {
    return (
      <div className="min-h-screen px-6 pt-16 pb-8 flex flex-col">
        <div className="text-center">
          <div className="text-[64px] animate-flame-flicker leading-none">{'\u{1F525}'}</div>
          <h1 className="mt-5 text-[36px] font-black leading-tight text-gradient">
            Day 1 starts now.
          </h1>
          <p className="mt-3 text-[15px]" style={{ color: '#bbb' }}>
            Every clean streak in history began with a Day 1. This is yours.
          </p>
        </div>

        <div className="mt-auto pt-8">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-transform active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #FF4500, #FF8C00)',
              boxShadow: '0 12px 30px -10px rgba(255, 69, 0, 0.65)',
            }}
          >
            {'Start My Quit Journey Again \u{1F525}'}
          </button>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="w-full mt-3 py-2 text-[13px]"
            style={{ color: '#888' }}
          >
            ← Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 pt-12 pb-8 flex flex-col">
      <div>
        <h1 className="text-[42px] font-black leading-tight text-white">
          It happens.
        </h1>
        <p className="mt-3 text-[15px]" style={{ color: '#bbb' }}>
          Quitting {habitLabel} is hard. One slip doesn&apos;t erase your progress.
        </p>
      </div>

      <div className="mt-6 glass-strong p-4">
        <div className="text-[10px] uppercase tracking-[0.18em]" style={{ color: '#777' }}>
          This streak
        </div>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div>
            <div className="mono-num text-[28px] font-extrabold text-gradient">{streak}</div>
            <div className="text-[11px]" style={{ color: '#999' }}>
              {streak === 1 ? 'day clean' : 'days clean'}
            </div>
          </div>
          <div>
            <div className="mono-num text-[28px] font-extrabold text-gradient">
              {formatMoney(money, { decimals: money < 100 ? 2 : 0, compact: money >= 1000 })}
            </div>
            <div className="text-[11px]" style={{ color: '#999' }}>money saved</div>
          </div>
        </div>
        {streak > 0 && (
          <div className="mt-4 text-[12px]" style={{ color: '#aaa' }}>
            That&apos;s real. Your body and bank account remember every clean day.
          </div>
        )}
      </div>

      <div
        className="mt-5 px-4 py-3 rounded-2xl text-[13px] flex items-start gap-3"
        style={{
          background: 'rgba(255, 69, 0, 0.08)',
          border: '1px solid rgba(255, 69, 0, 0.25)',
          color: '#FFC07A',
        }}
      >
        <div className="text-base leading-none mt-0.5">{'\u{1F4A1}'}</div>
        <div>
          Most people who quit for good take <span className="font-bold text-white">6+ attempts</span>.
          Each restart makes the next one easier.
        </div>
      </div>

      <div className="mt-auto pt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={reset}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-transform active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #FF4500, #FF8C00)',
            boxShadow: '0 12px 30px -10px rgba(255, 69, 0, 0.65)',
          }}
        >
          {'Reset & Try Again \u{1F525}'}
        </button>
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          className="w-full py-3 rounded-2xl font-bold text-[14px]"
          style={{
            background: 'transparent',
            color: '#bbb',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          Actually I&apos;m Still Good
        </button>
      </div>
    </div>
  );
}
