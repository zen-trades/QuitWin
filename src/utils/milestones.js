export const MILESTONES = [
  { id: 'm20',    minutes: 20,     icon: '\u{1FAC0}', label: 'Blood pressure normalizing' },
  { id: 'm480',   minutes: 480,    icon: '\u{1FA78}', label: 'Oxygen levels recovering' },
  { id: 'm1440',  minutes: 1440,   icon: '\u{1F493}', label: 'Heart attack risk dropping' },
  { id: 'm2880',  minutes: 2880,   icon: '⚡',    label: 'Nerve endings regenerating' },
  { id: 'm4320',  minutes: 4320,   icon: '\u{1F4A8}', label: 'Breathing gets easier' },
  { id: 'm10080', minutes: 10080,  icon: '\u{1FAC1}', label: 'Lung function improving' },
  { id: 'm43200', minutes: 43200,  icon: '\u{1FA7A}', label: 'Circulation fully restored' },
  { id: 'm129600', minutes: 129600, icon: '\u{1F4AA}', label: 'Lungs at 30% more capacity' },
];

export function getMinutesElapsed(quitDate) {
  if (!quitDate) return 0;
  const start = new Date(quitDate).getTime();
  if (Number.isNaN(start)) return 0;
  const diff = Date.now() - start;
  if (diff <= 0) return 0;
  return diff / 60000;
}
