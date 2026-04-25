import { useState } from 'react';

const WEEKS = 5;
const DAYS = WEEKS * 7;

function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export default function StreakCalendar({ user }) {
  const [today] = useState(() => startOfDay(Date.now()));
  const quitDay = user?.quitDate ? startOfDay(new Date(user.quitDate).getTime()) : today;
  const cells = [];
  for (let i = DAYS - 1; i >= 0; i -= 1) {
    const day = today - i * 86400000;
    const isClean = day >= quitDay && day <= today;
    const isToday = day === today;
    cells.push({ day, isClean, isToday });
  }

  const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="glass p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-[0.16em]" style={{ color: '#777' }}>
          Last 5 weeks
        </span>
        <div className="flex items-center gap-3 text-[10px]" style={{ color: '#777' }}>
          <span className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-sm bg-accent-gradient" /> Clean
          </span>
          <span className="flex items-center gap-1">
            <span
              className="inline-block w-2 h-2 rounded-sm"
              style={{ background: '#1A1A1A', border: '1px solid #2a2a2a' }}
            />
            Pre-quit
          </span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 mb-2">
        {weekdays.map((w, i) => (
          <div key={i} className="text-center text-[9px]" style={{ color: '#555' }}>
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((c) => (
          <div
            key={c.day}
            className="aspect-square rounded-md"
            style={{
              background: c.isClean
                ? 'linear-gradient(135deg, #FF4500, #FF8C00)'
                : '#1A1A1A',
              border: c.isToday
                ? '1.5px solid #FFFFFF'
                : '1px solid rgba(255,255,255,0.05)',
              boxShadow: c.isClean ? '0 0 8px rgba(255, 69, 0, 0.35)' : 'none',
              opacity: c.isClean ? 1 : 0.7,
            }}
          />
        ))}
      </div>
    </div>
  );
}
