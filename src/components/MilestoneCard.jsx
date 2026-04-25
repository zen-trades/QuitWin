export default function MilestoneCard({ milestone, unlocked }) {
  return (
    <div
      className={`glass min-w-[170px] max-w-[170px] p-4 flex flex-col gap-2 ${unlocked ? 'animate-pop-in' : ''}`}
      style={{
        opacity: unlocked ? 1 : 0.28,
        borderColor: unlocked ? 'rgba(255, 69, 0, 0.45)' : 'rgba(255,255,255,0.07)',
        boxShadow: unlocked
          ? '0 0 20px rgba(255, 69, 0, 0.25), inset 0 0 0 1px rgba(255, 140, 0, 0.25)'
          : 'none',
      }}
    >
      <div className="text-2xl" aria-hidden>{milestone.icon}</div>
      <div
        className="text-[10px] uppercase tracking-[0.16em]"
        style={{ color: unlocked ? '#FF8C00' : '#666' }}
      >
        {unlocked ? 'Unlocked' : 'Locked'}
      </div>
      <div className="text-[13px] font-semibold leading-snug" style={{ color: '#FFFFFF' }}>
        {milestone.label}
      </div>
    </div>
  );
}
