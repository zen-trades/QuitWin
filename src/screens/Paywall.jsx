import { useState } from 'react';
import { updateUser } from '../utils/storage';
import { formatMoney, getDayStreak, getMoneySaved } from '../utils/calculations';
import BottomNav from '../components/BottomNav';

function PricingButton({ price, period, badge, badgeColor, accent = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-5 py-4 rounded-2xl text-left flex items-center justify-between transition-transform active:scale-[0.99]"
      style={{
        background: accent
          ? 'linear-gradient(135deg, rgba(255, 69, 0, 0.18), rgba(255, 140, 0, 0.10))'
          : 'rgba(255, 255, 255, 0.05)',
        border: accent
          ? '1.5px solid rgba(255, 69, 0, 0.55)'
          : '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: accent ? '0 0 30px -8px rgba(255, 69, 0, 0.45)' : 'none',
      }}
    >
      <div>
        <div className="text-[20px] font-extrabold mono-num text-white">{price}</div>
        <div className="text-[12px]" style={{ color: '#aaa' }}>{period}</div>
      </div>
      {badge && (
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{
            background: badgeColor || 'rgba(255, 69, 0, 0.2)',
            color: '#FF8C00',
            border: '1px solid rgba(255, 140, 0, 0.4)',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function FeatureBullet({ icon, title, sub }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0"
        style={{ background: 'rgba(255, 69, 0, 0.10)', border: '1px solid rgba(255, 69, 0, 0.25)' }}
      >
        {icon}
      </div>
      <div>
        <div className="text-[14px] font-bold text-white">{title}</div>
        <div className="text-[12px]" style={{ color: '#999' }}>{sub}</div>
      </div>
    </div>
  );
}

export default function Paywall({ user, navigate, refreshUser }) {
  const [purchasing, setPurchasing] = useState(false);

  const streak = getDayStreak(user);
  const money = getMoneySaved(user);
  const cravings = user.cravingsDefeated || 0;

  const buy = () => {
    if (purchasing) return;
    setPurchasing(true);
    updateUser({ isPremium: true });
    refreshUser();
    setTimeout(() => navigate('dashboard'), 380);
  };

  return (
    <div className="pb-28 min-h-screen">
      <div className="px-5 pt-6 pb-2 flex items-center justify-between">
        <button type="button" onClick={() => navigate('dashboard')} className="text-[13px]" style={{ color: '#888' }}>
          ← Back
        </button>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gradient">
          Premium
        </span>
        <span className="w-12" />
      </div>

      <div className="px-6 mt-3 text-center">
        <div className="text-[64px] animate-flame-flicker leading-none">{'\u{1F525}'}</div>
        <h1 className="mt-3 text-[28px] font-black leading-tight text-white">
          You&apos;ve already come so far.
        </h1>
        <p className="mt-2 text-[13px]" style={{ color: '#aaa' }}>
          Don&apos;t lose your momentum, {user.name}.
        </p>
      </div>

      <div className="px-5 mt-5">
        <div className="glass-strong p-4 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="mono-num font-extrabold text-[20px] text-gradient">{streak}</div>
            <div className="text-[9px] mt-1 uppercase tracking-wider" style={{ color: '#777' }}>
              Days clean
            </div>
          </div>
          <div>
            <div className="mono-num font-extrabold text-[20px] text-gradient">
              {formatMoney(money, { decimals: money < 100 ? 2 : 0, compact: money >= 1000 })}
            </div>
            <div className="text-[9px] mt-1 uppercase tracking-wider" style={{ color: '#777' }}>
              Money saved
            </div>
          </div>
          <div>
            <div className="mono-num font-extrabold text-[20px] text-gradient">{cravings}</div>
            <div className="text-[9px] mt-1 uppercase tracking-wider" style={{ color: '#777' }}>
              Cravings crushed
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6 flex flex-col gap-4">
        <FeatureBullet icon={'\u{1F4CA}'} title="Advanced analytics" sub="Trigger heatmaps, mood graphs, deeper insights." />
        <FeatureBullet icon={'\u{1F465}'} title="Quit buddy" sub="Pair with a real human on the same journey." />
        <FeatureBullet icon={'\u{1F3AF}'} title="Daily missions" sub="Tiny wins that compound into a clean life." />
      </div>

      <div className="px-5 mt-7 flex flex-col gap-3">
        <PricingButton price="$6.99" period="per week" badge="Most popular" accent onClick={buy} />
        <PricingButton price="$39.99" period="lifetime" badge="Best value" onClick={buy} />
      </div>

      <div className="px-6 mt-6">
        <button
          type="button"
          onClick={buy}
          disabled={purchasing}
          className="w-full py-4 rounded-2xl font-extrabold text-base text-white transition-transform active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #FF4500, #FF8C00)',
            boxShadow: '0 12px 30px -10px rgba(255, 69, 0, 0.65), inset 0 0 0 1px rgba(255,255,255,0.15)',
          }}
        >
          {'Keep My Streak Alive \u{1F525}'}
        </button>
        <p className="text-center text-[11px] mt-3" style={{ color: '#666' }}>
          Cancel anytime · Join 10,000+ people who quit
        </p>
      </div>

      <BottomNav active="paywall" onNavigate={navigate} />
    </div>
  );
}
