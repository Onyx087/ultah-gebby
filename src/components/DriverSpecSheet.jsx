const SPECS = [
  { label: 'TEAM', value: 'Scuderia Meow', mono: false },
  { label: 'RACE NUMBER', value: '#21 (Season Upgrade)', mono: true },
  { label: 'BIRTH DATE', value: '30.12.2026', mono: true },
  { label: 'INSPIRATION', value: 'George Russell #63 & Oscar Piastri #81', mono: false },
  { label: 'TYRE COMPOUND', value: 'Soft — Purr Grip', mono: false },
];

const STATS = [
  { name: 'Cat Affinity', value: 100 },
  { name: 'GR63 & OP81 Sync', value: 100 },
  { name: 'Oscar Calmness', value: 90 },
  { name: 'George Pose Precision', value: 95 },
];

export default function DriverSpecSheet() {
  return (
    <section id="spec-sheet" className="py-11 md:py-16 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-baseline gap-1.5 lg:gap-4 pb-3.5 border-b border-ink mb-8">
          <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
            03 // FIA SCRUTINEERING
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.5vw,2.85rem)]">
            SEASON UPGRADE SPEC SHEET
          </h2>
          <p className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            DOC ID: FIA-SM21-2026
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Column 1 */}
          <div className="border border-ink rounded-[3px] bg-paper p-6">
            <div className="flex items-center gap-3.5 pb-4 border-b border-ink mb-4">
              <span className="font-display font-extrabold text-[3.1rem] leading-[0.9] text-accent">
                #21
              </span>
              <div>
                <span className="block font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted">
                  DRIVER / REGISTERED
                </span>
                <h3 className="font-display font-extrabold uppercase text-[2rem] leading-none mt-0.5">
                  GEBBY
                </h3>
              </div>
              <span className="ml-auto px-2 py-1 border-[1.5px] border-accent text-accent rounded-[2px] font-mono text-[0.72rem] font-semibold uppercase -rotate-4">
                PASSED
              </span>
            </div>

            <dl>
              {SPECS.map((row, idx) => (
                <div
                  key={row.label}
                  className={`flex justify-between items-baseline gap-4 py-2.5 ${
                    idx < SPECS.length - 1 ? 'border-b border-line' : ''
                  }`}
                >
                  <dt className="font-mono text-[0.7rem] tracking-[0.06em] uppercase text-muted">
                    {row.label}
                  </dt>
                  <dd className={`text-right font-semibold text-[0.92rem] ${row.mono ? 'font-mono' : ''}`}>
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 2 */}
          <div className="border border-ink rounded-[3px] bg-paper p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-ink mb-5 font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted">
                <span>TELEMETRY METRICS</span>
                <span>CERTIFIED 2026</span>
              </div>

              <div className="flex flex-col gap-5">
                {STATS.map((stat) => (
                  <div key={stat.name}>
                    <div className="flex justify-between items-baseline mb-2 text-[0.9rem] font-semibold">
                      <span>{stat.name}</span>
                      <span className="font-mono text-[0.75rem]">{stat.value}%</span>
                    </div>
                    <div
                      className="w-full h-[6px] bg-surface border border-line rounded-[2px] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={stat.value}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full bg-accent transition-colors duration-200"
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-3 border-t border-line font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted">
              NOTE: NO PENALTIES ISSUED. ALL STATS VERIFIED FOR SEASON 21.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
