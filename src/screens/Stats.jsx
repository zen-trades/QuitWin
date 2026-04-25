import {
  formatMoney,
  getDayStreak,
  getMoneySaved,
  generateHealthHistory,
  generateMoneyHistory,
} from '../utils/calculations';
import HealthChart from '../components/HealthChart';
import StreakCalendar from '../components/StreakCalendar';
import StatCard from '../components/StatCard';
import BottomNav from '../components/BottomNav';

function EmptyChart({ icon }) {
  return (
    <div
      className="flex flex-col items-center justify-center text-center py-10 px-4 rounded-2xl"
      style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)' }}
    >
      <div className="text-4xl mb-2" style={{ filter: 'grayscale(0.7)', opacity: 0.6 }}>{icon}</div>
      <div className="text-[14px] font-bold text-white">Your story starts today</div>
      <div className="text-[11px] mt-1" style={{ color: '#777' }}>
        Come back tomorrow to see your progress curve.
      </div>
    </div>
  );
}

export default function Stats({ user, navigate }) {
  const streak = getDayStreak(user);
  const longest = Math.max(user.longestStreak || 0, streak);
  const money = getMoneySaved(user);
  const cravings = user.cravingsDefeated || 0;

  const healthData = generateHealthHistory(user, 14);
  const moneyData = generateMoneyHistory(user, 14);

  const showPersonalBest = streak > 0 && streak >= (user.longestStreak || 0);
  const enoughHealth = healthData.some((d, i) => i > 0 && d.value !== healthData[0].value);
  const enoughMoney = moneyData.length >= 2 && moneyData[moneyData.length - 1].value > 0;

  return (
    <div className="pb-28">
      <div className="px-5 pt-6 pb-2 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em]" style={{ color: '#777' }}>
            Your progress
          </div>
          <div className="text-[26px] font-black leading-tight">
            <span className="text-white">Stats</span>
          </div>
        </div>
      </div>

      {showPersonalBest && (
        <div className="px-5 mt-3">
          <div
            className="glass-strong p-4 flex items-center gap-3 animate-pop-in"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 200, 0, 0.18), rgba(255, 140, 0, 0.10))',
              borderColor: 'rgba(255, 200, 0, 0.45)',
              boxShadow: '0 0 25px rgba(255, 175, 0, 0.30)',
            }}
          >
            <div className="text-2xl">{'\u{1F3C6}'}</div>
            <div>
              <div className="text-[14px] font-extrabold text-white">Personal Best</div>
              <div className="text-[11px]" style={{ color: '#FFD27A' }}>
                You&apos;ve never made it this far. Keep going.
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="px-5 mt-4 grid grid-cols-2 gap-3">
        <StatCard label="Days clean"        value={streak}                                    accent />
        <StatCard label="Longest streak"    value={longest}                                   sub="days" />
        <StatCard
          label="Money saved"
          value={formatMoney(money, { decimals: money < 100 ? 2 : 0, compact: money >= 1000 })}
          icon={'\u{1F4B0}'}
          floatIcon
          accent
        />
        <StatCard label="Cravings defeated" value={cravings}                                  icon={'\u{1F525}'} />
      </div>

      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[12px] font-bold tracking-wide text-white flex items-center gap-2">
            <span className="text-base">{'\u{2764}\u{FE0F}'}</span> Health Score
          </div>
          <div className="text-[10px]" style={{ color: '#777' }}>last 14 days</div>
        </div>
        <div className="glass p-3">
          {enoughHealth ? (
            <HealthChart data={healthData} gradientId="healthGrad" valueSuffix="" yDomain={[0, 100]} />
          ) : (
            <EmptyChart icon={'\u{2764}\u{FE0F}'} />
          )}
        </div>
      </div>

      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[12px] font-bold tracking-wide text-white flex items-center gap-2">
            <span className="text-base">{'\u{1F4B0}'}</span> Money Saved
          </div>
          <div className="text-[10px]" style={{ color: '#777' }}>last 14 days</div>
        </div>
        <div className="glass p-3">
          {enoughMoney ? (
            <HealthChart data={moneyData} gradientId="moneyGrad" valuePrefix="$" />
          ) : (
            <EmptyChart icon={'\u{1F4B0}'} />
          )}
        </div>
      </div>

      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[12px] font-bold tracking-wide text-white flex items-center gap-2">
            <span className="text-base">{'\u{1F4C5}'}</span> Streak Calendar
          </div>
        </div>
        <StreakCalendar user={user} />
      </div>

      <BottomNav active="stats" onNavigate={navigate} />
    </div>
  );
}
