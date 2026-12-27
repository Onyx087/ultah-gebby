export default function HeroSection({ theme, onDropConfetti }) {
  const liveryTag = theme === 'op81' ? 'LIVERY: OP81 PAPAYA' : 'LIVERY: GR63 TEAL';

  return (
    <section className="pt-9 pb-11 md:pt-14 md:pb-16 border-b border-ink">
      <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-12 items-center">
        <div>
          <div className="flex flex-wrap gap-3.5 pb-3.5 border-b border-ink mb-6 font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            <span>EDITION: 30.12.2026 // SECTOR 01</span>
            <span className="text-accent font-semibold">{liveryTag}</span>
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-ink mb-6">
            <span className="block text-[clamp(3.5rem,8.5vw,6.4rem)]">HAPPY 21ST</span>
            <span className="block text-[clamp(4.2rem,10vw,7.6rem)] sm:pl-12">
              <span className="text-accent font-bold">/</span> GEBBY
            </span>
          </h1>

          <p className="max-w-[48ch] text-accent-secondary text-[1.02rem] leading-[1.55] mb-7">
            Edisi cetak khusus untuk merayakan lap ke-21 di grid. Dirancang dengan ketenangan Oscar
            Piastri, presisi pose George Russell, dan standar kualitas Scuderia Meow.
          </p>

          <div className="flex flex-wrap items-center gap-5 mb-9">
            <button
              type="button"
              onClick={onDropConfetti}
              className="inline-flex items-center border border-ink rounded-[3px] bg-ink text-paper font-mono text-[0.78rem] font-semibold tracking-[0.08em] uppercase overflow-hidden hover:bg-accent-secondary hover:border-accent-secondary transition-colors cursor-pointer"
            >
              <span className="px-3 py-3 bg-accent text-accent-contrast border-r border-dashed border-paper/55">
                #21
              </span>
              <span className="px-5 py-3">DROP CONFETTI</span>
            </button>

            <a
              href="#pit-stop"
              className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-ink border-b border-ink pb-0.5 hover:text-accent hover:border-accent transition-colors"
            >
              JUMP TO PIT STOP &darr;
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-line pt-4 gap-3 font-mono uppercase">
            <div className="flex flex-col gap-0.5">
              <span className="text-[0.65rem] tracking-[0.06em] text-muted">CHASSIS</span>
              <span className="text-[0.85rem] font-semibold text-ink font-body normal-case">SM-21</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[0.65rem] tracking-[0.06em] text-muted">POWER UNIT</span>
              <span className="text-[0.85rem] font-semibold text-ink font-body normal-case">CAFFEINE V6</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[0.65rem] tracking-[0.06em] text-muted">TEAM</span>
              <span className="text-[0.85rem] font-semibold text-ink font-body normal-case">SCUDERIA MEOW</span>
            </div>
          </div>
        </div>

        {/* Monochrome Risograph Line-Art SVG: Cat in Racing Helmet #21 */}
        <figure className="m-0">
          <div className="relative border border-ink rounded-[3px] bg-surface p-4">
            <span className="absolute -top-px -left-px w-2.5 h-2.5 border-t-2 border-l-2 border-ink" />
            <span className="absolute -top-px -right-px w-2.5 h-2.5 border-t-2 border-r-2 border-ink" />
            <span className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b-2 border-l-2 border-ink" />
            <span className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b-2 border-r-2 border-ink" />

            <div className="flex justify-between font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted border-b border-line pb-2 mb-2">
              <span>FIG. 01 &mdash; AERO SPEC</span>
              <span>SCALE 1:1</span>
            </div>

            <svg
              viewBox="0 0 420 420"
              className="w-full h-auto block"
              role="img"
              aria-label="Ilustrasi line-art kucing mengenakan helm balap bernomor 21"
            >
              <circle cx="216" cy="218" r="142" fill="var(--accent)" opacity="0.12" />
              <line x1="20" y1="210" x2="400" y2="210" stroke="#141413" strokeWidth="0.6" strokeDasharray="4 6" opacity="0.35" />
              <line x1="210" y1="24" x2="210" y2="396" stroke="#141413" strokeWidth="0.6" strokeDasharray="4 6" opacity="0.35" />
              <circle cx="210" cy="210" r="158" fill="none" stroke="#141413" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.45" />

              {/* Cat Ears */}
              <path d="M126 146 L112 72 L176 110" fill="#F5F3EE" stroke="#141413" strokeWidth="3" strokeLinejoin="round" />
              <path d="M128 134 L121 90 L161 114" fill="var(--accent)" stroke="#141413" strokeWidth="1.5" strokeLinejoin="round" opacity="0.85" />
              <path d="M294 146 L308 72 L244 110" fill="#F5F3EE" stroke="#141413" strokeWidth="3" strokeLinejoin="round" />
              <path d="M292 134 L299 90 L259 114" fill="var(--accent)" stroke="#141413" strokeWidth="1.5" strokeLinejoin="round" opacity="0.85" />

              {/* Helmet Shell */}
              <path
                d="M98 222 C98 136, 148 94, 210 94 C272 94, 322 136, 322 222 C322 276, 294 316, 248 332 L242 346 L178 346 L172 332 C126 316, 98 276, 98 222 Z"
                fill="#F5F3EE"
                stroke="#141413"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M196 95 L224 95 L228 156 L192 156 Z" fill="var(--accent)" stroke="#141413" strokeWidth="2" />
              <line x1="210" y1="95" x2="210" y2="156" stroke="#F5F3EE" strokeWidth="2" />

              {/* Side Aero Lines */}
              <path d="M104 200 L144 196 M102 214 L138 212" stroke="#141413" strokeWidth="1.6" />
              <path d="M316 200 L276 196 M318 214 L282 212" stroke="#141413" strokeWidth="1.6" />

              {/* Visor */}
              <path
                d="M124 194 C150 174, 270 174, 296 194 C300 228, 292 262, 268 276 C236 286, 184 286, 152 276 C128 262, 120 228, 124 194 Z"
                fill="#141413"
                stroke="#141413"
                strokeWidth="2.5"
              />
              <path d="M142 198 C162 186, 258 186, 278 198" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />

              {/* Cat Eyes */}
              <path d="M158 226 Q176 212 194 226 Q176 238 158 226 Z" fill="#F5F3EE" />
              <ellipse cx="176" cy="225" rx="4" ry="8" fill="#141413" />
              <path d="M226 226 Q244 212 262 226 Q244 238 226 226 Z" fill="#F5F3EE" />
              <ellipse cx="244" cy="225" rx="4" ry="8" fill="#141413" />

              {/* Nose & Mouth */}
              <path d="M204 246 L216 246 L210 254 Z" fill="var(--accent)" />
              <path
                d="M210 254 L210 262 M210 262 Q202 268 196 263 M210 262 Q218 268 224 263"
                fill="none"
                stroke="#F5F3EE"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Whiskers */}
              <line x1="156" y1="252" x2="108" y2="246" stroke="#141413" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="156" y1="260" x2="112" y2="266" stroke="#141413" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="264" y1="252" x2="312" y2="246" stroke="#141413" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="264" y1="260" x2="308" y2="266" stroke="#141413" strokeWidth="1.8" strokeLinecap="round" />

              {/* Chin Vents */}
              <rect x="172" y="298" width="76" height="16" rx="2" fill="none" stroke="#141413" strokeWidth="1.8" />
              <line x1="188" y1="298" x2="188" y2="314" stroke="#141413" strokeWidth="1.5" />
              <line x1="204" y1="298" x2="204" y2="314" stroke="#141413" strokeWidth="1.5" />
              <line x1="220" y1="298" x2="220" y2="314" stroke="#141413" strokeWidth="1.5" />
              <line x1="234" y1="298" x2="234" y2="314" stroke="#141413" strokeWidth="1.5" />

              {/* #21 Decal */}
              <rect x="164" y="130" width="92" height="36" rx="2" fill="#F5F3EE" stroke="#141413" strokeWidth="2" />
              <text x="210" y="156" textAnchor="middle" fontFamily="'Barlow Condensed', sans-serif" fontSize="28" fontWeight="800" fill="#141413" letterSpacing="1">
                #21
              </text>

              {/* Collar / HANS */}
              <path d="M138 358 C160 342, 260 342, 282 358 L296 382 L124 382 Z" fill="none" stroke="#141413" strokeWidth="2.5" />
              <line x1="178" y1="346" x2="172" y2="382" stroke="#141413" strokeWidth="1.8" />
              <line x1="242" y1="346" x2="248" y2="382" stroke="#141413" strokeWidth="1.8" />

              {/* Dimension Callout */}
              <line x1="354" y1="94" x2="354" y2="346" stroke="#141413" strokeWidth="1" />
              <line x1="348" y1="94" x2="360" y2="94" stroke="#141413" strokeWidth="1" />
              <line x1="348" y1="346" x2="360" y2="346" stroke="#141413" strokeWidth="1" />
              <text
                x="366"
                y="226"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="10"
                fill="#141413"
                transform="rotate(90 366 226)"
                textAnchor="middle"
              >
                SPEC-21 // FIA
              </text>
            </svg>

            <div className="flex justify-between font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted border-t border-line pt-2 mt-2">
              <span>SUBJECT: GEBBY / CAT-SPEC</span>
              <span>NO. 21</span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
