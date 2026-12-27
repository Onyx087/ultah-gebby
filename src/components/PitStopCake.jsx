import { useState } from 'react';

export default function PitStopCake() {
  const [extinguished, setExtinguished] = useState(false);

  const handleToggle = () => {
    if (!extinguished) setExtinguished(true);
  };

  return (
    <section id="pit-stop" className="py-11 md:py-16 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-baseline gap-1.5 lg:gap-4 pb-3.5 border-b border-ink mb-8">
          <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
            02 // PIT STOP
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.5vw,2.85rem)]">
            BIRTHDAY TELEMETRY CAKE
          </h2>
          <p className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            CLICK CAKE OR BUTTON TO EXTINGUISH
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-7 items-stretch">
          <div
            role="button"
            tabIndex={0}
            aria-label="Tiup lilin kue ulang tahun"
            onClick={handleToggle}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggle();
              }
            }}
            className="blueprint-grid border border-ink rounded-[3px] px-5 py-4 flex flex-col justify-between cursor-pointer"
          >
            <div className="flex justify-between font-mono text-[0.68rem] tracking-[0.06em] uppercase text-muted">
              <span>DIAGRAM: C-21A</span>
              <span>FUEL: SUGAR &amp; CREAM</span>
            </div>

            <svg viewBox="0 0 420 260" className="w-full max-w-[440px] my-2 mx-auto block" aria-hidden="true">
              <line x1="48" y1="226" x2="372" y2="226" stroke="#141413" strokeWidth="2.5" />
              <line x1="74" y1="234" x2="346" y2="234" stroke="#141413" strokeWidth="1" strokeDasharray="6 4" />

              {/* Bottom Tier */}
              <rect x="86" y="164" width="248" height="62" rx="2" fill="#F5F3EE" stroke="#141413" strokeWidth="2.5" />
              <rect x="86" y="188" width="248" height="16" fill="var(--accent)" opacity="0.9" />
              <line x1="86" y1="188" x2="334" y2="188" stroke="#141413" strokeWidth="1.5" />
              <line x1="86" y1="204" x2="334" y2="204" stroke="#141413" strokeWidth="1.5" />
              <g fill="#141413">
                <rect x="106" y="164" width="12" height="12" />
                <rect x="130" y="164" width="12" height="12" />
                <rect x="154" y="164" width="12" height="12" />
                <rect x="254" y="164" width="12" height="12" />
                <rect x="278" y="164" width="12" height="12" />
                <rect x="302" y="164" width="12" height="12" />
              </g>

              {/* Top Tier */}
              <rect x="128" y="112" width="164" height="52" rx="2" fill="#ECE9E1" stroke="#141413" strokeWidth="2.5" />
              <path d="M128 130 L146 142 L164 130 L182 142 L200 130 L218 142 L236 130 L254 142 L272 130 L292 142" fill="none" stroke="#141413" strokeWidth="2" />
              <text x="210" y="156" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fontWeight="600" fill="#141413">
                SEASON 21
              </text>

              {/* Candles */}
              {[
                { x: 158, y: 72, h: 40, flameCls: 'flame', dFlame: 'M164 40 C172 50, 171 61, 164 64 C157 61, 156 50, 164 40 Z', dInner: 'M164 49 C167 54, 167 59, 164 61 C161 59, 161 54, 164 49 Z', dSmoke: 'M164 60 Q158 46 168 34 T162 14' },
                { x: 204, y: 62, h: 50, flameCls: 'flame flame-2', dFlame: 'M210 28 C219 39, 218 51, 210 54 C202 51, 201 39, 210 28 Z', dInner: 'M210 38 C214 43, 214 49, 210 51 C206 49, 206 43, 210 38 Z', dSmoke: 'M210 50 Q218 36 206 24 T212 6' },
                { x: 250, y: 72, h: 40, flameCls: 'flame flame-3', dFlame: 'M256 40 C264 50, 263 61, 256 64 C249 61, 248 50, 256 40 Z', dInner: 'M256 49 C259 54, 259 59, 256 61 C253 59, 253 54, 256 49 Z', dSmoke: 'M256 60 Q262 46 252 34 T258 14' },
              ].map((c, i) => (
                <g key={i}>
                  <rect x={c.x} y={c.y} width="12" height={c.h} fill="#F5F3EE" stroke="#141413" strokeWidth="2" />
                  <line x1={c.x} y1={c.y + 12} x2={c.x + 12} y2={c.y + 8} stroke="var(--accent)" strokeWidth="3" />
                  <line x1={c.x} y1={c.y + 26} x2={c.x + 12} y2={c.y + 22} stroke="var(--accent)" strokeWidth="3" />
                  <line x1={c.x + 6} y1={c.y - 8} x2={c.x + 6} y2={c.y} stroke="#141413" strokeWidth="1.8" />
                  {!extinguished ? (
                    <g className={c.flameCls}>
                      <path d={c.dFlame} fill="#E66F00" stroke="#141413" strokeWidth="1.2" />
                      <path d={c.dInner} fill="#F5F3EE" />
                    </g>
                  ) : (
                    <g className="smoke-anim">
                      <path d={c.dSmoke} fill="none" stroke="#4A5568" strokeWidth="1.6" strokeLinecap="round" />
                    </g>
                  )}
                </g>
              ))}

              <line x1="56" y1="112" x2="56" y2="226" stroke="#141413" strokeWidth="1" />
              <line x1="50" y1="112" x2="62" y2="112" stroke="#141413" strokeWidth="1" />
              <text x="44" y="172" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="#141413" transform="rotate(-90 44 172)" textAnchor="middle">
                21 YEARS
              </text>
            </svg>

            <div className="flex justify-between font-mono text-[0.68rem] tracking-[0.06em] uppercase text-muted">
              <span>{extinguished ? 'CANDLES: OUT (0/3)' : 'CANDLES: LIT (3/3)'}</span>
              <span>BOX BOX</span>
            </div>
          </div>

          <div className="border border-ink rounded-[3px] bg-surface p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center pb-3 border-b border-line font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
              <span>PIT STOP PROCEDURE</span>
              <span
                className={`px-2 py-0.5 border rounded-[2px] font-semibold ${
                  extinguished
                    ? 'bg-accent border-accent text-accent-contrast'
                    : 'bg-paper border-ink text-ink'
                }`}
              >
                {extinguished ? 'LOGGED' : 'PENDING'}
              </span>
            </div>

            <div className="my-6">
              <h3 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(1.9rem,3.5vw,2.45rem)] mb-3">
                {extinguished ? 'WISH LOGGED // SEASON 21 READY' : 'MAKE A WISH BEFORE BOXING'}
              </h3>
              <p className="text-accent-secondary leading-[1.55]">
                {extinguished
                  ? 'Selamat ulang tahun ke-21, Gebby. Semoga selalu sehat, tenang di setiap lap baru, dikelilingi hal-hal baik, dan semua target tahun ini finis di podium.'
                  : 'Tarik napas, siapkan satu harapan paling penting untuk usia 21 tahun, lalu padamkan lilin untuk mengonfirmasi strategi musim baru.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={extinguished}
                onClick={() => setExtinguished(true)}
                className="border border-ink rounded-[3px] bg-accent text-accent-contrast px-5 py-2.5 font-mono text-[0.75rem] font-semibold tracking-[0.07em] uppercase hover:bg-ink disabled:bg-surface disabled:text-muted disabled:border-line disabled:cursor-default transition-colors cursor-pointer"
              >
                EXTINGUISH
              </button>
              {extinguished && (
                <button
                  type="button"
                  onClick={() => setExtinguished(false)}
                  className="border border-ink rounded-[3px] bg-transparent text-ink px-4 py-2.5 font-mono text-[0.75rem] font-medium tracking-[0.07em] uppercase hover:bg-paper transition-colors cursor-pointer"
                >
                  RE-LIGHT
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
