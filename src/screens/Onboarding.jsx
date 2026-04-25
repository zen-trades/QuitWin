import { useMemo, useState } from 'react';
import { saveUser } from '../utils/storage';
import Particles from '../components/Particles';

const HABITS = [
  { id: 'vaping',    emoji: '\u{1F6AC}', label: 'Vaping',     tint: 'rgba(66,135,245,0.13)',  motto: 'I hate being controlled by a device' },
  { id: 'smoking',   emoji: '\u{1F6AD}', label: 'Smoking',    tint: 'rgba(180,180,180,0.10)', motto: 'My lungs deserve better' },
  { id: 'alcohol',   emoji: '\u{1F37A}', label: 'Alcohol',    tint: 'rgba(160,32,240,0.13)',  motto: 'I want to wake up clear-headed' },
  { id: 'weed',      emoji: '\u{1F33F}', label: 'Weed',       tint: 'rgba(0,200,80,0.13)',    motto: 'I need my motivation back' },
  { id: 'caffeine',  emoji: '\u{2615}',  label: 'Caffeine',   tint: 'rgba(160,100,30,0.15)',  motto: 'I’m tired of the anxiety' },
  { id: 'porn',      emoji: '\u{1F51E}', label: 'Porn',       tint: 'rgba(255,0,80,0.13)',    motto: 'I want real connection back' },
];

const DURATIONS = ['Less than 1 year', '1–3 years', '3–5 years', '5+ years'];
const ATTEMPTS = ['First time', '2–3 times', '4+ times', 'Lost count'];
const TRIGGERS = ['Stress', 'Boredom', 'Social situations', 'Morning routine'];

const TESTIMONIALS = [
  { name: 'Jake',  age: 24, city: 'Atlanta', day: 34, quote: 'I’d tried to quit 4 times before this. Day 34 and I haven’t touched my vape once. Actually insane.' },
  { name: 'Priya', age: 29, city: 'Houston', day: 12, quote: 'The craving SOS button literally saved me at a party last weekend. I almost caved. I didn’t.' },
  { name: 'Tyler', age: 31, city: 'Chicago', day: 21, quote: 'I’ve saved $340 in 3 weeks. That number alone keeps me going every single day.' },
];

const TOTAL_STEPS = 8;

function ProgressBar({ step }) {
  return (
    <div className="px-5 pt-5 pb-3 flex items-center gap-2">
      <div className="flex-1 grid grid-cols-8 gap-1.5">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <span
            key={i}
            className="h-1 rounded-full"
            style={{
              background:
                i < step
                  ? 'linear-gradient(90deg, #FF4500, #FF8C00)'
                  : 'rgba(255,255,255,0.08)',
            }}
          />
        ))}
      </div>
      <span className="text-[10px] font-semibold tracking-wider" style={{ color: '#777' }}>
        {step} of {TOTAL_STEPS}
      </span>
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-4 rounded-2xl font-extrabold text-base text-white transition-transform active:scale-[0.98] ${className}`}
      style={{
        background: disabled
          ? 'rgba(255,255,255,0.06)'
          : 'linear-gradient(135deg, #FF4500, #FF8C00)',
        boxShadow: disabled
          ? 'none'
          : '0 12px 30px -10px rgba(255, 69, 0, 0.65), inset 0 0 0 1px rgba(255,255,255,0.15)',
        color: disabled ? '#666' : '#fff',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {children}
    </button>
  );
}

function ScreenShell({ direction, children }) {
  const cls = direction === 'back' ? 'animate-slide-in-left' : 'animate-slide-in-right';
  return (
    <div className={`flex flex-col min-h-screen pb-8 ${cls}`}>
      {children}
    </div>
  );
}

function Screen1({ direction, onNext }) {
  return (
    <ScreenShell direction={direction}>
      <div className="relative px-6 pt-16 pb-6 flex-1 flex flex-col">
        <Particles count={28} />
        <div className="relative z-10 flex-1 flex flex-col">
          <h1
            className="text-[54px] font-black leading-none tracking-tight text-gradient"
            style={{ fontWeight: 900 }}
          >
            Congratulations.
          </h1>
          <p className="mt-5 text-lg" style={{ color: '#bbb', lineHeight: 1.45 }}>
            You&apos;re about to start the most important journey of your life.
          </p>
          <div className="mt-10 glass p-5">
            <div
              className="text-[10px] uppercase tracking-[0.2em] mb-2"
              style={{ color: '#777' }}
            >
              From Tony Robbins
            </div>
            <div className="text-base font-semibold leading-snug text-white">
              &ldquo;The only impossible journey is the one you never begin.&rdquo;
            </div>
          </div>
          <div className="mt-auto pt-10">
            <PrimaryButton onClick={onNext}>I&apos;m Ready</PrimaryButton>
          </div>
        </div>
      </div>
    </ScreenShell>
  );
}

function Screen2({ direction, onNext }) {
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <p className="text-[26px] font-extrabold leading-tight text-white">
          This program has helped
        </p>
        <p className="mt-1 text-[40px] font-black leading-none">
          <span className="text-gradient">10,000+</span>
        </p>
        <p className="mt-1 text-[16px] font-medium" style={{ color: '#bbb' }}>
          people across <span className="text-white font-semibold">30+ countries</span> quit for good.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="glass p-4">
              <div className="flex items-center justify-between">
                <div className="text-[14px] font-bold text-white">
                  {t.name}, {t.age} <span style={{ color: '#777' }}>· {t.city}</span>
                </div>
                <div className="text-[10px] font-semibold" style={{ color: '#FF8C00' }}>
                  Day {t.day} ✓
                </div>
              </div>
              <div className="mt-1 text-[12px]" style={{ color: '#FFC97A' }}>
                ★ ★ ★ ★ ★
              </div>
              <p className="mt-2 text-[13px] leading-snug" style={{ color: '#cfcfcf' }}>
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <PrimaryButton onClick={onNext}>Join Them →</PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function CredibilityRow({ icon, title, sub }) {
  return (
    <div className="glass p-4 flex items-center gap-4">
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center text-xl shrink-0"
        style={{ background: 'rgba(255, 69, 0, 0.10)', border: '1px solid rgba(255, 69, 0, 0.25)' }}
      >
        {icon}
      </div>
      <div>
        <div className="text-[14px] font-bold text-white">{title}</div>
        {sub && <div className="text-[12px]" style={{ color: '#999' }}>{sub}</div>}
      </div>
    </div>
  );
}

function Screen3({ direction, onNext }) {
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <h1 className="text-[34px] font-black leading-tight text-white">
          Built by people who&apos;ve been through it.
        </h1>
        <p className="mt-3 text-[15px]" style={{ color: '#aaa' }}>
          Designed using the latest psychology and neuroscience to eliminate cravings — not just suppress them.
        </p>
        <div className="mt-7 flex flex-col gap-3">
          <CredibilityRow icon={'\u{1F9E0}'} title="Neuroscience-backed methods" sub="Rewire the urge response" />
          <CredibilityRow icon={'\u{1F4CA}'} title="Clinically proven techniques" sub="CBT + behavioral science" />
          <CredibilityRow icon={'\u{1F525}'} title="73% success rate" sub="Across 10,000+ users" />
        </div>
        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onNext}>This Is Different. Show Me How. →</PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function NoRow({ text }) {
  return (
    <div className="glass p-4 flex items-center gap-4">
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center font-black text-lg shrink-0"
        style={{ background: 'rgba(255, 69, 86, 0.12)', border: '1px solid rgba(255, 69, 86, 0.4)', color: '#FF5A6E' }}
      >
        ✗
      </div>
      <div className="text-[15px] font-bold text-white">{text}</div>
    </div>
  );
}

function Screen4({ direction, onNext }) {
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <h1 className="text-[40px] font-black leading-[1.05]">
          NO cravings <br />
          <span className="text-gradient">you can&apos;t handle.</span>
        </h1>
        <p className="mt-4 text-[15px]" style={{ color: '#aaa' }}>
          Most people quit within 6 days. You won&apos;t even feel like you&apos;re trying.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <NoRow text="NO willpower required" />
          <NoRow text="NO weight gain" />
          <NoRow text="NO lifestyle overhaul" />
        </div>
        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onNext}>I Want This →</PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function HabitCard({ habit, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(habit.id)}
      className="text-left p-3 rounded-2xl transition-all"
      style={{
        background: selected ? '#FF4500' : habit.tint,
        border: selected
          ? '1.5px solid #FF8C00'
          : '1px solid rgba(255,255,255,0.07)',
        boxShadow: selected ? '0 0 24px rgba(255, 69, 0, 0.45)' : 'none',
        transform: selected ? 'scale(1.03)' : 'scale(1)',
      }}
    >
      <div className="text-2xl">{habit.emoji}</div>
      <div className="mt-1 text-[14px] font-bold" style={{ color: selected ? '#fff' : '#fff' }}>
        {habit.label}
      </div>
      <div className="mt-0.5 text-[10px] leading-snug" style={{ color: selected ? 'rgba(255,255,255,0.85)' : '#aaa' }}>
        {habit.motto}
      </div>
    </button>
  );
}

function Screen5({ direction, onNext, value, setValue }) {
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <h1 className="text-[28px] font-black leading-tight text-white">
          What are you ready to leave behind?
        </h1>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {HABITS.map((h) => (
            <HabitCard key={h.id} habit={h} selected={value === h.id} onSelect={setValue} />
          ))}
        </div>
        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onNext} disabled={!value}>
            Continue →
          </PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function Pill({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-2 text-[13px] font-semibold transition-colors"
      style={{
        background: active ? '#FF4500' : '#111',
        color: active ? '#fff' : '#bbb',
        border: active ? '1.5px solid #FF8C00' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: 30,
      }}
    >
      {label}
    </button>
  );
}

function PillGroup({ label, options, value, onChange }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: '#777' }}>
        {label}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Pill key={o} label={o} active={value === o} onClick={() => onChange(o)} />
        ))}
      </div>
    </div>
  );
}

function Screen6({ direction, onNext, duration, setDuration, attempts, setAttempts, trigger, setTrigger }) {
  const ready = duration && attempts && trigger;
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <h1 className="text-[28px] font-black leading-tight text-white">
          Let&apos;s build your quit plan.
        </h1>
        <p className="mt-2 text-[14px]" style={{ color: '#aaa' }}>
          A few quick questions to personalize your journey.
        </p>
        <div className="mt-6 flex flex-col gap-5">
          <PillGroup label="How long" options={DURATIONS} value={duration} onChange={setDuration} />
          <PillGroup label="Quit attempts" options={ATTEMPTS} value={attempts} onChange={setAttempts} />
          <PillGroup label="Biggest trigger" options={TRIGGERS} value={trigger} onChange={setTrigger} />
        </div>
        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onNext} disabled={!ready}>
            Continue →
          </PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function comparisonForFiveYear(amount) {
  if (amount < 1000) return 'a new iPhone';
  if (amount < 5000) return 'a luxury vacation';
  if (amount < 15000) return 'a brand new car';
  return 'a house down payment';
}

function Screen7({ direction, onNext, dailyCost, setDailyCost }) {
  const week = dailyCost * 7;
  const month = dailyCost * 30;
  const year = dailyCost * 365;
  const fiveYear = year * 5;
  const sliderPct = ((dailyCost - 1) / (50 - 1)) * 100;

  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col">
        <h1 className="text-[26px] font-black leading-tight text-white">
          Here&apos;s what it&apos;s really costing you.
        </h1>
        <div className="mt-7 text-center">
          <div
            className="mono-num font-black text-gradient"
            style={{ fontSize: 56, lineHeight: 1 }}
          >
            ${dailyCost}
          </div>
          <div className="mt-1 text-[12px] tracking-[0.2em] uppercase" style={{ color: '#777' }}>
            per day
          </div>
        </div>
        <div className="mt-6 px-1">
          <input
            type="range"
            min="1"
            max="50"
            step="1"
            value={dailyCost}
            onChange={(e) => setDailyCost(Number(e.target.value))}
            className="orange-range"
            style={{ '--val': `${sliderPct}%` }}
          />
          <div className="flex justify-between text-[10px] mt-1" style={{ color: '#666' }}>
            <span>$1</span>
            <span>$50</span>
          </div>
        </div>

        <div className="mt-5 glass p-4">
          <Row label="Per week"  value={`$${week.toFixed(0)}`} />
          <Row label="Per month" value={`$${month.toFixed(0)}`} />
          <Row label="Per year"  value={`$${year.toLocaleString()}`} />
          <div className="flex items-center justify-between pt-3 mt-1">
            <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: '#777' }}>
              5 years
            </span>
            <span className="mono-num font-extrabold text-[24px] text-gradient">
              ${fiveYear.toLocaleString()}
            </span>
          </div>
        </div>

        <div
          className="mt-4 px-4 py-3 rounded-2xl text-[13px]"
          style={{
            background: 'rgba(255, 69, 0, 0.08)',
            border: '1px solid rgba(255, 69, 0, 0.25)',
            color: '#FFC07A',
          }}
        >
          That&apos;s {comparisonForFiveYear(fiveYear)} — gone.
        </div>

        <div className="mt-auto pt-6">
          <PrimaryButton onClick={onNext}>I Want That Money Back →</PrimaryButton>
        </div>
      </div>
    </ScreenShell>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[13px]" style={{ color: '#aaa' }}>{label}</span>
      <span className="mono-num font-semibold text-white">{value}</span>
    </div>
  );
}

function Screen8({ direction, onNext, name, setName, quitDate, setQuitDate }) {
  const ready = name.trim().length > 0;
  return (
    <ScreenShell direction={direction}>
      <div className="relative px-6 pt-4 pb-6 flex-1 flex flex-col">
        <Particles count={20} />
        <div className="relative z-10 flex-1 flex flex-col">
          <h1 className="text-[36px] font-black leading-tight text-white">
            One last thing.
          </h1>
          <p className="mt-2 text-[14px]" style={{ color: '#aaa' }}>
            No credit card needed to start.
          </p>

          <div className="mt-7 flex flex-col gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: '#777' }}>
                Your first name
              </div>
              <input
                type="text"
                value={name}
                placeholder="Alex"
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-4 rounded-2xl outline-none"
                style={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#fff',
                }}
              />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: '#777' }}>
                Your quit date & time
              </div>
              <input
                type="datetime-local"
                value={quitDate}
                onChange={(e) => setQuitDate(e.target.value)}
                className="w-full px-4 py-4 rounded-2xl outline-none mono-num"
                style={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#fff',
                  fontSize: 16,
                  colorScheme: 'dark',
                }}
              />
            </div>
          </div>

          <div className="mt-auto pt-8">
            <PrimaryButton onClick={onNext} disabled={!ready}>
              {'Start My Freedom Journey \u{1F525}'}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </ScreenShell>
  );
}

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

function PaywallScreen({ direction, name, habit, fiveYearSavings, onComplete }) {
  return (
    <ScreenShell direction={direction}>
      <div className="px-6 pt-10 pb-6 flex-1 flex flex-col">
        <div className="text-center">
          <div className="text-[68px] animate-flame-flicker leading-none">{'\u{1F525}'}</div>
          <h1 className="mt-4 text-[28px] font-black leading-tight text-white">
            Your personalized quit plan is ready.
          </h1>
          <p className="mt-2 text-[13px]" style={{ color: '#aaa' }}>
            Built for <span className="text-white font-semibold">{name}</span> · Quitting{' '}
            <span className="text-white font-semibold capitalize">{habit}</span>
          </p>
        </div>

        <div className="mt-6 glass-strong p-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Days clean" value="∞" />
          <Stat label="5yr savings" value={`$${Math.round(fiveYearSavings).toLocaleString()}`} accent />
          <Stat label="Cravings beat" value="∞" />
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <PricingButton price="$6.99" period="per week" badge="Most popular" accent onClick={onComplete} />
          <PricingButton price="$39.99" period="lifetime" badge="Best value" onClick={onComplete} />
        </div>

        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onComplete}>{'Keep My Streak Alive \u{1F525}'}</PrimaryButton>
          <p className="text-center text-[11px] mt-3" style={{ color: '#666' }}>
            Cancel anytime · Join 10,000+ people who quit
          </p>
        </div>
      </div>
    </ScreenShell>
  );
}

function Stat({ label, value, accent = false }) {
  return (
    <div>
      <div
        className={`mono-num font-extrabold text-[18px] ${accent ? 'text-gradient' : 'text-white'}`}
      >
        {value}
      </div>
      <div className="text-[9px] mt-1 uppercase tracking-wider" style={{ color: '#777' }}>
        {label}
      </div>
    </div>
  );
}

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState('forward');

  const [habit, setHabit] = useState('');
  const [duration, setDuration] = useState('');
  const [attempts, setAttempts] = useState('');
  const [trigger, setTrigger] = useState('');
  const [dailyCost, setDailyCost] = useState(15);
  const [name, setName] = useState('');
  const defaultDate = useMemo(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }, []);
  const [quitDate, setQuitDate] = useState(defaultDate);

  const fiveYearSavings = dailyCost * 365 * 5;

  const next = () => {
    setDirection('forward');
    setStep((s) => s + 1);
  };

  const handlePaywallComplete = () => {
    const iso = new Date(quitDate).toISOString();
    const user = {
      name: name.trim(),
      quitting: habit,
      quitDate: iso,
      dailyCost,
      frequency: 'daily',
      duration,
      quitAttempts: attempts,
      trigger,
      cravingsDefeated: 0,
      streakDays: 0,
      longestStreak: 0,
      checkIns: [],
      isPremium: false,
    };
    saveUser(user);
    onComplete(user);
  };

  if (step === 9) {
    return (
      <PaywallScreen
        direction={direction}
        name={name || 'Friend'}
        habit={habit}
        fiveYearSavings={fiveYearSavings}
        onComplete={handlePaywallComplete}
      />
    );
  }

  return (
    <div>
      <ProgressBar step={step} />
      {step === 1 && <Screen1 direction={direction} onNext={next} />}
      {step === 2 && <Screen2 direction={direction} onNext={next} />}
      {step === 3 && <Screen3 direction={direction} onNext={next} />}
      {step === 4 && <Screen4 direction={direction} onNext={next} />}
      {step === 5 && (
        <Screen5 direction={direction} onNext={next} value={habit} setValue={setHabit} />
      )}
      {step === 6 && (
        <Screen6
          direction={direction}
          onNext={next}
          duration={duration} setDuration={setDuration}
          attempts={attempts} setAttempts={setAttempts}
          trigger={trigger} setTrigger={setTrigger}
        />
      )}
      {step === 7 && (
        <Screen7 direction={direction} onNext={next} dailyCost={dailyCost} setDailyCost={setDailyCost} />
      )}
      {step === 8 && (
        <Screen8
          direction={direction}
          onNext={next}
          name={name} setName={setName}
          quitDate={quitDate} setQuitDate={setQuitDate}
        />
      )}
    </div>
  );
}
