# QuitWin — CLAUDE.md

A mobile-first habit-quitting web app: vaping, smoking, alcohol, weed, caffeine, porn.
React 19 + Tailwind CSS 4 (via @tailwindcss/vite) + Recharts + Vite 8. No backend.
All state lives in `localStorage` under the key `quitwin_user`.

## Commands

```
npm install
npm run dev       # vite dev server
npm run build
npm run lint      # eslint .
```

## Hard rules

- Never use class components. Functional components + hooks only.
- Mobile-first always. Layout is centered with `max-width: 390px` (`.app-shell`).
- All money / streak / health math goes through `src/utils/calculations.js`. Do not
  recompute these inline elsewhere — derive everything from `dailyCost` and `quitDate`.
- Read user state via `getUser` and write via `saveUser` / `updateUser`. Don't touch
  `localStorage` directly outside `src/utils/storage.js`.
- No new dependencies without asking first.
- No emojis in code comments.
- Never break the lint rules from `eslint.config.js`. Run `npm run lint` before
  declaring work done.

## File map

```
src/
  App.jsx                       state-based router (no React Router)
  main.jsx                      entry
  index.css                     tailwind import + design tokens + every keyframe

  utils/
    storage.js                  getUser / saveUser / updateUser / clearUser
    calculations.js             getMoneySaved, getDayStreak, getHealthScore,
                                formatTimer, formatMoney, getElapsedSeconds,
                                generateHealthHistory, generateMoneyHistory
    milestones.js               MILESTONES + getMinutesElapsed

  components/
    BottomNav.jsx               fixed bottom nav (Home / Stats / Premium)
    StatCard.jsx                glassmorphism stat tile, optional floatIcon prop
    MilestoneCard.jsx           frosted, pop-in on unlock
    HealthChart.jsx             AreaChart with orange gradient fill
    StreakCalendar.jsx          5-week heatmap
    BreathingAnimation.jsx      4-7-8 cycle with tick-driven phase logic
    Particles.jsx               floating orange dots (onboarding 1 + 8)

  screens/
    Onboarding.jsx              8 onboarding screens + inline paywall (screen 9)
    Dashboard.jsx               live timer, stat trio, milestones, SOS button
    CravingSOS.jsx              3-min reset timer + 4 distraction tools
    Stats.jsx                   stat grid + charts + streak calendar
    Paywall.jsx                 premium upsell
    Relapse.jsx                 compassionate slip flow + reset
```

## Routing

`App.jsx` is a state machine. Screens: `onboarding`, `dashboard`, `sos`, `stats`,
`paywall`, `relapse`. Initial state is computed synchronously inside the
`useState` initializer (NOT in a `useEffect`) to avoid lint flicker.

## localStorage schema (`quitwin_user`)

```js
{
  name: string,
  quitting: 'vaping' | 'smoking' | 'alcohol' | 'weed' | 'caffeine' | 'porn',
  quitDate: string,           // ISO timestamp
  dailyCost: number,
  frequency: 'daily' | 'weekly' | 'occasionally',
  duration: 'Less than 1 year' | '1-3 years' | '3-5 years' | '5+ years',
  quitAttempts: 'First time' | '2-3 times' | '4+ times' | 'Lost count',
  trigger: 'Stress' | 'Boredom' | 'Social situations' | 'Morning routine',
  cravingsDefeated: number,
  streakDays: number,
  longestStreak: number,
  checkIns: string[],         // ISO timestamps
  isPremium: boolean,
}
```

`streakDays` is stored but the "live" day-streak comes from `getDayStreak(user)`,
which derives days from `quitDate`. `streakDays` only updates on explicit events
(e.g. relapse reset).

## Design tokens

| Token            | Value                                            |
|------------------|--------------------------------------------------|
| Background       | `#0D0D0D` (gradient to `#0F0F0F` top-to-bottom)  |
| Card surface     | `rgba(255,255,255,0.04)` + `blur(10px)`          |
| Card border      | `rgba(255,255,255,0.07)`                         |
| Primary accent   | `#FF4500`                                        |
| Accent gradient  | `linear-gradient(135deg, #FF4500, #FF8C00)`      |
| Success          | `#00FF87`                                        |
| Body text        | `#AAAAAA`                                        |
| Labels           | `#777777`                                        |
| Border radius    | 16-22px on every card                            |
| Headlines        | 800-900 weight                                   |
| Big numbers      | monospace, tabular-nums, 48px+                   |

Utilities live in `index.css`: `.glass`, `.glass-strong`, `.text-gradient`,
`.bg-accent-gradient`, `.mono-num`, plus every keyframe (`slide-in-right`,
`slide-in-left`, `pulse-ring`, `stagger-fade-up`, `coin-float`, `pop-in`,
`float-up`, `flame-flicker`, `shake`).

## Health score curve

Defined in `calculations.js`. Linear interpolation between breakpoints (minutes,
score):

```
[0, 10], [20, 15], [480, 25], [1440, 35], [2880, 45],
[4320, 55], [10080, 65], [43200, 80], [129600, 100]
```

## Health milestones

`milestones.js` exports 8 milestones at 20m, 8h, 24h, 48h, 72h, 1w, 1mo, 3mo.
Use `getMinutesElapsed(user.quitDate)` to compare; an item is unlocked when
elapsed >= `minutes`.

## Add-a-screen checklist

1. Create the screen in `src/screens/` as a default-exported function component.
2. Import any of the existing utility helpers — never duplicate the math.
3. Add the route to `App.jsx`'s switch.
4. Add a `<BottomNav>` at the bottom if it's a top-level tab.
5. Run `npm run lint`. Zero errors before merging.
