const HEALTH_BREAKPOINTS = [
  [0, 10],
  [20, 15],
  [480, 25],
  [1440, 35],
  [2880, 45],
  [4320, 55],
  [10080, 65],
  [43200, 80],
  [129600, 100],
];

export function getElapsedSeconds(quitDate) {
  if (!quitDate) return 0;
  const start = new Date(quitDate).getTime();
  if (Number.isNaN(start)) return 0;
  const diff = (Date.now() - start) / 1000;
  return diff > 0 ? diff : 0;
}

export function getMoneySaved(user) {
  if (!user) return 0;
  const seconds = getElapsedSeconds(user.quitDate);
  const days = seconds / 86400;
  const cost = Number(user.dailyCost) || 0;
  return Math.max(0, days * cost);
}

export function getDayStreak(user) {
  if (!user) return 0;
  const seconds = getElapsedSeconds(user.quitDate);
  return Math.floor(seconds / 86400);
}

export function getHealthScore(user) {
  if (!user) return 0;
  const minutes = getElapsedSeconds(user.quitDate) / 60;
  if (minutes <= HEALTH_BREAKPOINTS[0][0]) return HEALTH_BREAKPOINTS[0][1];
  for (let i = 1; i < HEALTH_BREAKPOINTS.length; i += 1) {
    const [m1, s1] = HEALTH_BREAKPOINTS[i];
    if (minutes <= m1) {
      const [m0, s0] = HEALTH_BREAKPOINTS[i - 1];
      const t = (minutes - m0) / (m1 - m0);
      return Math.round(s0 + t * (s1 - s0));
    }
  }
  return 100;
}

export function formatTimer(quitDate) {
  const total = Math.floor(getElapsedSeconds(quitDate));
  const days = Math.floor(total / 86400);
  const hrs = Math.floor((total % 86400) / 3600);
  const min = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return { days: pad(days), hrs: pad(hrs), min: pad(min), sec: pad(sec) };
}

export function formatMoney(amount, opts = {}) {
  const { decimals = 2, compact = false } = opts;
  const value = Number.isFinite(amount) ? amount : 0;
  if (compact && value >= 1000) {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    return `$${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
  }
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

function minutesToHealth(minutes) {
  if (minutes <= 0) return HEALTH_BREAKPOINTS[0][1];
  for (let i = 1; i < HEALTH_BREAKPOINTS.length; i += 1) {
    const [m1, s1] = HEALTH_BREAKPOINTS[i];
    if (minutes <= m1) {
      const [m0, s0] = HEALTH_BREAKPOINTS[i - 1];
      const t = (minutes - m0) / (m1 - m0);
      return Math.round(s0 + t * (s1 - s0));
    }
  }
  return 100;
}

export function generateHealthHistory(user, points = 14) {
  if (!user) return [];
  const totalMinutes = getElapsedSeconds(user.quitDate) / 60;
  if (totalMinutes <= 0) {
    return Array.from({ length: points }, (_, i) => ({
      label: `D${i + 1}`,
      value: HEALTH_BREAKPOINTS[0][1],
    }));
  }
  const startDate = new Date(user.quitDate).getTime();
  const result = [];
  for (let i = points - 1; i >= 0; i -= 1) {
    const t = Date.now() - i * 86400000;
    const minutes = Math.max(0, (t - startDate) / 60000);
    result.push({
      label: new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      value: minutesToHealth(minutes),
    });
  }
  return result;
}

export function generateMoneyHistory(user, points = 14) {
  if (!user) return [];
  const cost = Number(user.dailyCost) || 0;
  const startDate = new Date(user.quitDate).getTime();
  const result = [];
  for (let i = points - 1; i >= 0; i -= 1) {
    const t = Date.now() - i * 86400000;
    const days = Math.max(0, (t - startDate) / 86400000);
    result.push({
      label: new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      value: Math.round(days * cost * 100) / 100,
    });
  }
  return result;
}
