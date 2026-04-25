import { useState } from 'react';

function buildParticles(count, seed) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, (_, i) => {
    const left = rand() * 100;
    const size = 3 + rand() * 6;
    const duration = 7 + rand() * 8;
    const delay = -rand() * duration;
    const opacity = 0.3 + rand() * 0.5;
    return { i, left, size, duration, delay, opacity };
  });
}

export default function Particles({ count = 22 }) {
  const [items] = useState(() => buildParticles(count, Date.now() % 999983));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.i}
          className="particle animate-float-up"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
