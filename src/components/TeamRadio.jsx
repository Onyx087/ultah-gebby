import { useEffect, useRef, useState } from 'react';

const LINES = [
  {
    time: '00:00:01',
    speaker: 'RACE ENG',
    text: '"Box this lap, Gebby. Welcome to Season 21. Selamat ulang tahun yang ke-21."',
  },
  // Edit ucapan personal di bawah ini
  {
    time: '00:00:14',
    speaker: 'PIT WALL',
    text: '"Semoga di umur yang baru ini semua rencana lancar tanpa red flag, dikelilingi hal-hal baik, kucing-kucing lucu, dan podium kecil di setiap hari biasa. Tetap tenang seperti Oscar dan percaya diri seperti George."',
  },
  {
    time: '00:00:29',
    speaker: 'RACE ENG',
    text: '"Clear air ahead for 2027. Enjoy the lap, P1 is yours."',
  },
];

export default function TeamRadio({ theme }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [statusLabel, setStatusLabel] = useState('RADIO STANDBY');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const stopRadio = (completed = false) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setActiveIndex(-1);
    setStatusLabel(completed ? 'TRANSMISSION COMPLETE' : 'RADIO STANDBY');
  };

  const toggleRadio = () => {
    if (isPlaying) {
      stopRadio(false);
      return;
    }

    setIsPlaying(true);
    setStatusLabel('RADIO ACTIVE');
    setActiveIndex(0);

    let idx = 0;
    timerRef.current = setInterval(() => {
      idx += 1;
      if (idx >= LINES.length) {
        stopRadio(true);
        return;
      }
      setActiveIndex(idx);
    }, 2400);
  };

  return (
    <section id="team-radio" className="py-11 md:py-16 border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-baseline gap-1.5 lg:gap-4 pb-3.5 border-b border-ink mb-8">
          <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
            04 // PIT WALL COMMS
          </span>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2rem,4.5vw,2.85rem)]">
            TEAM RADIO TRANSCRIPT
          </h2>
          <p className="font-mono text-[0.75rem] tracking-[0.06em] uppercase text-muted">
            CH. 21 &mdash; ENCRYPTED
          </p>
        </div>

        <div className="border border-ink border-l-[5px] border-l-accent rounded-[3px] bg-paper transition-colors">
          <div className="flex flex-wrap justify-between items-center gap-3 px-5 py-3.5 border-b border-ink bg-surface">
            <div className="flex items-center gap-3.5">
              <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-ink">
                TEAM RADIO
              </span>
              <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
                {statusLabel}
              </span>
              <div
                aria-hidden="true"
                className={`flex items-center gap-[3px] h-4 ${isPlaying ? 'eq-playing' : ''}`}
              >
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span key={bar} className="block w-[2px] h-1 bg-ink transition-all" />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleRadio}
              className="border border-ink rounded-[3px] bg-accent text-accent-contrast px-3.5 py-2 font-mono text-[0.7rem] font-semibold tracking-[0.07em] uppercase hover:bg-ink transition-colors cursor-pointer"
            >
              {isPlaying ? 'STOP TRANSCRIPT' : 'PLAY TRANSCRIPT'}
            </button>
          </div>

          <div className="px-5 py-2">
            {LINES.map((line, i) => (
              <div
                key={line.time}
                className={`grid grid-cols-1 sm:grid-cols-[80px_92px_1fr] gap-1 sm:gap-3.5 items-baseline py-3.5 px-2 transition-colors ${
                  i < LINES.length - 1 ? 'border-b border-line' : ''
                } ${activeIndex === i ? 'bg-surface' : ''}`}
              >
                <span className="font-mono text-[0.75rem] tracking-[0.06em] text-muted">{line.time}</span>
                <span className="font-mono text-[0.75rem] tracking-[0.06em] uppercase font-semibold text-accent">
                  {line.speaker}
                </span>
                <p className="text-[0.98rem] text-ink">{line.text}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-between px-5 py-2.5 border-t border-line font-mono text-[0.65rem] tracking-[0.06em] uppercase text-muted">
            <span>SOURCE: PIT WALL // 30.12.2026</span>
            <span>MODE: {theme.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
