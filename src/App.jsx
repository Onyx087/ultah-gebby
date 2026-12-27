import { useEffect, useState } from 'react';
import ConfettiCanvas from './components/ConfettiCanvas.jsx';
import IntroGate from './components/IntroGate.jsx';
import HeroSection from './components/HeroSection.jsx';
import PitStopCake from './components/PitStopCake.jsx';
import DriverSpecSheet from './components/DriverSpecSheet.jsx';
import TeamRadio from './components/TeamRadio.jsx';
import PaddockQuiz from './components/PaddockQuiz.jsx';
import PitPassVouchers from './components/PitPassVouchers.jsx';
import DrsModal from './components/DrsModal.jsx';

export default function App() {
  const [theme, setTheme] = useState('gr63');
  const [gateOpen, setGateOpen] = useState(true);
  const [burstCount, setBurstCount] = useState(0);
  const [drsOpen, setDrsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = gateOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateOpen]);

  return (
    <>
      <ConfettiCanvas burstCount={burstCount} />
      <IntroGate onEnter={() => setGateOpen(false)} />

      {/* Sticky Editorial Masthead */}
      <header className="sticky top-0 z-50 bg-paper border-b border-ink">
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 border border-ink rounded-[3px] bg-accent text-accent-contrast font-display font-extrabold text-[1.45rem] leading-none">
              21
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold uppercase text-[1.15rem] tracking-[0.02em]">
                PADDOCK ZINE
              </span>
              <span className="font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted mt-0.5">
                NO. 021 &mdash; 30.12.2026
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Accent livery switcher">
            <span className="hidden sm:inline font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted mr-1">
              ACCENT
            </span>
            {[
              { id: 'gr63', label: 'GR63', color: '#009E96' },
              { id: 'op81', label: 'OP81', color: '#E66F00' },
            ].map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 border rounded-[3px] px-2.5 py-1.5 font-mono text-[0.7rem] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-transparent text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  <span
                    className="w-[9px] h-[9px] rounded-[2px] inline-block"
                    style={{ backgroundColor: opt.color }}
                  />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main>
        <HeroSection
          theme={theme}
          onDropConfetti={() => setBurstCount((c) => c + 1)}
        />
        <PitStopCake />
        <DriverSpecSheet />
        <TeamRadio theme={theme} />
        <PaddockQuiz />
        <PitPassVouchers />
      </main>

      <footer className="pt-7 pb-10">
        <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap justify-between items-center gap-3.5">
          <div className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            <span>PRINTED FOR 30.12.2026</span>
            <span className="mx-2">//</span>
            <span>GEBBY &mdash; SEASON 21 EDITION</span>
          </div>
          <button
            type="button"
            onClick={() => setDrsOpen(true)}
            className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-ink border-b border-ink pb-0.5 hover:text-accent hover:border-accent transition-colors cursor-pointer"
          >
            ACTIVATE DRS
          </button>
        </div>
      </footer>

      <DrsModal isOpen={drsOpen} onClose={() => setDrsOpen(false)} />
    </>
  );
}
