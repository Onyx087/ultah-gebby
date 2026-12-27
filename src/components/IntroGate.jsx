import { useEffect, useState } from 'react';

const TARGET_DATE = new Date('2026-12-30T00:00:00+07:00').getTime();

function pad(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

export default function IntroGate({ onEnter }) {
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });
  const [lightsOn, setLightsOn] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | armed | go | hidden

  useEffect(() => {
    const update = () => {
      const diff = TARGET_DATE - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', mins: '00', secs: '00' });
        return;
      }
      setTimeLeft({
        days: pad(Math.floor(diff / (1000 * 60 * 60 * 24))),
        hours: pad(Math.floor((diff / (1000 * 60 * 60)) % 24)),
        mins: pad(Math.floor((diff / (1000 * 60)) % 60)),
        secs: pad(Math.floor((diff / 1000) % 60)),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const handleLaunch = () => {
    if (phase !== 'idle') return;
    setPhase('armed');

    [1, 2, 3, 4, 5].forEach((n) => {
      setTimeout(() => setLightsOn(n), 220 * n);
    });

    const lightsOutDelay = 220 * 5 + 520;
    setTimeout(() => {
      setLightsOn(0);
      setPhase('go');
    }, lightsOutDelay);

    setTimeout(() => {
      setPhase('hidden');
      if (onEnter) onEnter();
    }, lightsOutDelay + 900);
  };

  if (phase === 'hidden') return null;

  const statusText =
    phase === 'go'
      ? 'LIGHTS OUT — HAPPY BIRTHDAY'
      : phase === 'armed'
      ? 'SEQUENCE: RED LIGHTS ARMED'
      : 'SESSION STATUS: GRID FORMATION';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Paddock entry countdown"
      className={`fixed inset-0 z-[120] bg-paper flex items-center justify-center p-5 transition-opacity duration-500 ${
        phase === 'hidden' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-[720px] border border-ink rounded-[3px] bg-paper flex flex-col">
        <div className="flex justify-between items-center px-[18px] py-2.5 border-b border-ink text-muted font-mono text-[0.72rem] tracking-[0.06em] uppercase">
          <span>TIMING TOWER // ISSUE 21</span>
          <span>30.12.2026</span>
        </div>

        <div className="px-6 pt-10 pb-9 text-left">
          <p className="font-mono text-[0.72rem] tracking-[0.06em] uppercase font-semibold text-accent mb-2.5">
            GRAND PRIX OF GEBBY — PRE-RACE HOLD
          </p>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(3rem,8vw,4.75rem)] mb-7">
            SEASON 21
            <br />
            LAUNCH CONTROL
          </h2>

          {/* 5 Flat Vector Start Lights */}
          <div className="max-w-[440px] mb-4">
            <svg viewBox="0 0 380 88" className="w-full h-auto block" role="img" aria-label="Start light gantry">
              <rect x="6" y="8" width="368" height="72" rx="3" fill="#141413" stroke="#141413" strokeWidth="1" />
              <line x1="6" y1="24" x2="374" y2="24" stroke="#2D2D2A" strokeWidth="1" />
              {[0, 1, 2, 3, 4].map((idx) => {
                const x = 24 + idx * 70;
                const isOn = idx < lightsOn;
                return (
                  <g key={idx}>
                    <rect x={x} y="30" width="52" height="40" rx="2" fill="#1E1E1C" stroke="#3A3A36" strokeWidth="1" />
                    <circle
                      cx={x + 26}
                      cy="50"
                      r="14"
                      fill={isOn ? '#D12C26' : '#2B2B28'}
                      style={{ transition: 'fill 0.08s linear' }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <p
            className={`inline-block font-mono text-[0.72rem] tracking-[0.06em] uppercase font-medium px-2.5 py-1.5 border mb-6 transition-colors ${
              phase === 'go'
                ? 'border-accent bg-accent text-accent-contrast'
                : 'border-line bg-surface text-ink'
            }`}
          >
            {statusText}
          </p>

          {/* Minimalist Timing Tower Countdown */}
          <div className="grid grid-cols-4 border border-ink rounded-[3px] mb-7 max-w-[440px]" aria-live="polite">
            {[
              { label: 'DAYS', val: timeLeft.days },
              { label: 'HRS', val: timeLeft.hours },
              { label: 'MIN', val: timeLeft.mins },
              { label: 'SEC', val: timeLeft.secs },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`px-3.5 py-3 flex flex-col gap-0.5 ${i < 3 ? 'border-r border-ink' : ''}`}
              >
                <span className="font-mono text-[0.65rem] tracking-[0.06em] text-muted">{item.label}</span>
                <span className="font-display font-extrabold text-[1.7rem] sm:text-[2.1rem] leading-none">
                  {item.val}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleLaunch}
            disabled={phase !== 'idle'}
            className="inline-flex items-center border border-ink rounded-[3px] bg-ink text-paper px-6 py-3 font-mono text-[0.78rem] font-semibold tracking-[0.08em] uppercase hover:bg-accent-secondary hover:border-accent-secondary disabled:opacity-70 disabled:cursor-wait transition-colors cursor-pointer"
          >
            PREVIEW / ENTER
          </button>
        </div>

        <div className="flex justify-between items-center px-[18px] py-2.5 border-t border-ink text-muted font-mono text-[0.72rem] tracking-[0.06em] uppercase">
          <span>SCUDERIA MEOW // #21</span>
          <span>GR63 &times; OP81 EDITION</span>
        </div>
      </div>
    </div>
  );
}
