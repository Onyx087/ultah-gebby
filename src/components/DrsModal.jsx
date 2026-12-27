import { useEffect, useRef } from 'react';

export default function DrsModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drs-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[150] bg-ink/60 flex items-center justify-center p-5"
    >
      <div className="w-full max-w-[520px] border border-ink border-t-[5px] border-t-accent rounded-[3px] bg-paper">
        <div className="flex justify-between items-center px-5 py-3 border-b border-ink font-mono text-[0.72rem] tracking-[0.06em] uppercase text-muted">
          <span>DRS ZONE OPEN // +21 KM/H</span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup modal DRS"
            className="text-ink font-semibold hover:text-accent cursor-pointer"
          >
            CLOSE [X]
          </button>
        </div>

        <h3
          id="drs-modal-title"
          className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-[clamp(2.2rem,5vw,3rem)] px-5 pt-6 pb-3"
        >
          P1 ON TRACK,
          <br />
          P1 IN FRIENDSHIP
        </h3>

        <div className="px-5 pt-2 pb-6 flex flex-col gap-3.5">
          <blockquote className="px-4 py-3.5 border-l-[3px] border-accent bg-surface">
            <p className="text-[1.05rem] font-semibold mb-1.5">
              &ldquo;Pretty decent birthday, I&rsquo;d say.&rdquo;
            </p>
            <footer className="font-mono text-[0.68rem] tracking-[0.06em] uppercase text-muted">
              &mdash; OSCAR PIASTRI // #81
            </footer>
          </blockquote>

          <blockquote className="px-4 py-3.5 border-l-[3px] border-accent bg-surface">
            <p className="text-[1.05rem] font-semibold mb-1.5">
              &ldquo;Blimey, what a day.&rdquo;
            </p>
            <footer className="font-mono text-[0.68rem] tracking-[0.06em] uppercase text-muted">
              &mdash; GEORGE RUSSELL // #63
            </footer>
          </blockquote>
        </div>

        <div className="flex justify-between items-center px-5 py-3 border-t border-line font-mono text-[0.7rem] tracking-[0.06em] uppercase text-muted">
          <span>SCUDERIA MEOW ARCHIVE</span>
          <span>30.12.2026</span>
        </div>
      </div>
    </div>
  );
}
