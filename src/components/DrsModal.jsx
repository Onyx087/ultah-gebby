import { useEffect, useState } from 'react'

export default function DrsModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    function onKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button className="drs-link mono" onClick={() => setOpen(true)} type="button">ACTIVATE DRS <span aria-hidden="true">↗</span></button>
      {open && (
        <div className="modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }} role="presentation">
          <section aria-labelledby="drs-title" aria-modal="true" className="drs-modal" role="dialog">
            <button aria-label="Tutup modal" className="modal-close mono" onClick={() => setOpen(false)} type="button">CLOSE ×</button>
            <p className="mono modal-kicker">DRS ENABLED / FRIENDSHIP MODE</p>
            <h2 id="drs-title">P1 on track,<br /><span>P1 in friendship.</span></h2>
            <blockquote><p>“Pretty decent birthday, I'd say.”</p><cite className="mono">— OSCAR PIASTRI, PROBABLY</cite></blockquote>
            <blockquote><p>“Blimey, what a day.”</p><cite className="mono">— GEORGE RUSSELL, ALSO PROBABLY</cite></blockquote>
            <p className="mono modal-signoff">END OF TRANSMISSION · 30.12.2026</p>
          </section>
        </div>
      )}
    </>
  )
}
