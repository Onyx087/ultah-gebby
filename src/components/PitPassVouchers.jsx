import { useState } from 'react';

const VOUCHERS = [
  {
    id: 'coffee',
    tag: 'PASS 01 // PADDOCK CLUB',
    title: '1X TRAKTIR KOPI',
    desc: 'Berlaku di kedai pilihan Gebby. Espresso, latte, atau es kopi susu tanpa syarat pit stop.',
    code: 'SM-21-001',
    bars: [2, 4, 1.5, 5, 2, 3, 1.5, 6, 2, 3.5, 1.5, 5, 2, 4, 3],
  },
  {
    id: 'dinner',
    tag: 'PASS 02 // HOSPITALITY',
    title: '1X BEBAS PILIH TEMPAT MAKAN',
    desc: 'Gebby pegang kemudi strategi penuh. Bebas tentukan lokasi dan menu makan terbaik.',
    code: 'SM-21-002',
    bars: [4, 1.5, 3, 6, 2, 4, 1.5, 3, 5, 2, 4, 1.5, 5, 2, 3],
  },
  {
    id: 'movie',
    tag: 'PASS 03 // SCREENING',
    title: '1X BEBAS PILIH FILM',
    desc: 'Hak veto penuh untuk satu sesi nonton. Tidak boleh ada komplain genre dari pit wall.',
    code: 'SM-21-003',
    bars: [3, 5, 2, 3, 1.5, 6, 2, 4, 1.5, 5, 2, 3, 5, 2, 2],
  },
];

function Barcode({ heights }) {
  let y = 0;
  return (
    <svg className="w-[34px] h-[82px]" viewBox="0 0 36 100" aria-hidden="true">
      {heights.map((h, i) => {
        const rect = <rect key={i} x="0" y={y} width="36" height={h} fill="#141413" />;
        y += h + 2.8;
        return rect;
      })}
    </svg>
  );
}

export default function PitPassVouchers() {
  const [redeemed, setRedeemed] = useState({});

  const toggle = (id) => {
    setRedeemed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="vouchers" className="py-11 md:py-16 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-baseline gap-1.5 lg:gap-4 pb-3.5 border-b border-ink mb-8">
          <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
            06 // ACCESS PASSES
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.5vw,2.85rem)]">
            BIRTHDAY PIT PASS VOUCHERS
          </h2>
          <p className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            CLICK ANY PASS TO REDEEM
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {VOUCHERS.map((v) => {
            const isRedeemed = Boolean(redeemed[v.id]);
            return (
              <article
                key={v.id}
                role="button"
                tabIndex={0}
                aria-pressed={isRedeemed}
                onClick={() => toggle(v.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(v.id);
                  }
                }}
                className="relative grid grid-cols-[1fr_64px] border border-ink hover:border-accent rounded-[3px] bg-paper cursor-pointer overflow-hidden transition-colors"
              >
                <div
                  className={`p-[18px] flex flex-col justify-between border-r-[1.5px] border-dashed border-ink transition-opacity ${
                    isRedeemed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div>
                    <div className="flex justify-between gap-2 font-mono text-[0.62rem] tracking-[0.06em] uppercase text-accent font-semibold mb-4">
                      <span>{v.tag}</span>
                      <span>VALID: 2027</span>
                    </div>
                    <h3 className="font-display font-extrabold uppercase text-[1.85rem] leading-none mb-2.5">
                      {v.title}
                    </h3>
                    <p className="text-[0.88rem] text-accent-secondary leading-[1.5] mb-5">
                      {v.desc}
                    </p>
                  </div>
                  <span className="font-mono text-[0.62rem] tracking-[0.06em] uppercase text-muted">
                    {isRedeemed ? 'STAMPED — CLICK TO RESET' : 'CLICK TO STAMP REDEEMED'}
                  </span>
                </div>

                <div
                  className={`px-2.5 py-3.5 bg-surface flex flex-col items-center justify-between transition-opacity ${
                    isRedeemed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <span
                    className="font-mono text-[0.62rem] tracking-[0.06em] text-muted"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {v.code}
                  </span>
                  <Barcode heights={v.bars} />
                </div>

                <div
                  aria-hidden="true"
                  className={`absolute top-1/2 left-[42%] -translate-x-1/2 -translate-y-1/2 -rotate-12 border-[2.5px] border-accent text-accent bg-paper/92 px-3.5 py-1.5 font-display font-extrabold uppercase text-[1.6rem] tracking-[0.08em] leading-none pointer-events-none transition-opacity ${
                    isRedeemed ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  REDEEMED
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
