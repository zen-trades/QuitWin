export default function StatCard({
  label,
  value,
  sub,
  icon,
  floatIcon = false,
  accent = false,
  glow = false,
  className = '',
  children,
}) {
  return (
    <div
      className={`glass p-4 flex flex-col gap-1 ${className}`}
      style={{
        boxShadow: glow ? '0 0 28px rgba(255, 69, 0, 0.18), inset 0 0 0 1px rgba(255, 69, 0, 0.35)' : 'none',
        borderColor: glow ? 'rgba(255, 69, 0, 0.35)' : undefined,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.14em]" style={{ color: '#777' }}>
          {label}
        </span>
        {icon ? (
          <span
            className={`text-lg leading-none ${floatIcon ? 'coin-animate' : ''}`}
            aria-hidden
          >
            {icon}
          </span>
        ) : null}
      </div>
      {value !== undefined && (
        <div
          className={`mono-num text-[26px] leading-tight font-extrabold ${accent ? 'text-gradient' : ''}`}
          style={{ color: accent ? undefined : '#FFFFFF' }}
        >
          {value}
        </div>
      )}
      {sub && (
        <div className="text-[11px]" style={{ color: '#777' }}>
          {sub}
        </div>
      )}
      {children}
    </div>
  );
}
