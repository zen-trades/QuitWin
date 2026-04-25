const ITEMS = [
  { id: 'dashboard', label: 'Home', icon: 'home' },
  { id: 'stats',     label: 'Stats', icon: 'stats' },
  { id: 'paywall',   label: 'Premium', icon: 'crown' },
];

function NavIcon({ kind, active }) {
  const stroke = active ? '#FF4500' : '#666';
  if (kind === 'home') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-8.5Z"
          stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'stats') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M4 20V10M10 20V4M16 20v-8M22 20H2"
          stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 8l4 3 5-6 5 6 4-3v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z"
        stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-40"
      style={{ pointerEvents: 'none' }}
    >
      <div
        className="mx-3 mb-3 flex justify-around items-center py-3 glass-strong"
        style={{ pointerEvents: 'auto' }}
      >
        {ITEMS.map((it) => {
          const isActive = active === it.id;
          return (
            <button
              key={it.id}
              type="button"
              onClick={() => onNavigate(it.id)}
              className="flex flex-col items-center gap-1 px-4 py-1"
            >
              <NavIcon kind={it.icon} active={isActive} />
              <span
                className="text-[11px] tracking-wide"
                style={{
                  color: isActive ? '#FF4500' : '#666',
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {it.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
