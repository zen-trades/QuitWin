import { useEffect, useState } from 'react';

const PHASES = [
  { name: 'Inhale', seconds: 4, color: '#FF4500', scale: 1.35 },
  { name: 'Hold',   seconds: 7, color: '#FF8C00', scale: 1.35 },
  { name: 'Exhale', seconds: 8, color: '#FFAA33', scale: 0.85 },
];

const TOTAL = PHASES.reduce((sum, p) => sum + p.seconds, 0);

function phaseAtTick(tick) {
  const within = tick % TOTAL;
  let acc = 0;
  for (let i = 0; i < PHASES.length; i += 1) {
    acc += PHASES[i].seconds;
    if (within < acc) {
      const start = acc - PHASES[i].seconds;
      return {
        phase: PHASES[i],
        remaining: PHASES[i].seconds - (within - start),
      };
    }
  }
  return { phase: PHASES[0], remaining: PHASES[0].seconds };
}

export default function BreathingAnimation() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const { phase, remaining } = phaseAtTick(tick);

  return (
    <div className="flex flex-col items-center gap-5 py-4">
      <div className="text-[10px] uppercase tracking-[0.22em]" style={{ color: '#777' }}>
        4 · 7 · 8 Breathing
      </div>
      <div className="relative w-44 h-44 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${phase.color}33 0%, transparent 65%)`,
            transition: 'background 1s ease',
          }}
        />
        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: 132,
            height: 132,
            background: `linear-gradient(135deg, ${phase.color}, #FF8C00)`,
            transform: `scale(${phase.scale})`,
            transition: `transform ${phase.seconds}s cubic-bezier(0.45, 0, 0.55, 1)`,
            boxShadow: `0 0 50px ${phase.color}88`,
          }}
        >
          <div className="text-center">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90">
              {phase.name}
            </div>
            <div className="mono-num text-4xl font-extrabold text-white leading-tight">
              {remaining}
            </div>
          </div>
        </div>
      </div>
      <div className="text-xs text-center" style={{ color: '#999' }}>
        Follow the circle. Breathe with the rhythm.
      </div>
    </div>
  );
}
