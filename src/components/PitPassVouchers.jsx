import { useState } from 'react'

const vouchers = [
  { id: 'coffee', amount: '01×', title: 'Traktir kopi', note: 'One coffee, on us.' },
  { id: 'dinner', amount: '01×', title: 'Pilih tempat makan', note: 'You call the venue.' },
  { id: 'film', amount: '01×', title: 'Pilih film', note: 'Your pick. No vetoes.' },
]

function Barcode() {
  return <svg className="barcode" viewBox="0 0 78 30" aria-hidden="true"><path d="M2 2v25M6 2v25M11 2v25M14 2v25M20 2v25M23 2v25M29 2v25M35 2v25M39 2v25M44 2v25M51 2v25M55 2v25M61 2v25M67 2v25M70 2v25M76 2v25" stroke="currentColor" strokeWidth="2" /></svg>
}

export default function PitPassVouchers() {
  const [redeemed, setRedeemed] = useState([])

  function toggleVoucher(id) {
    setRedeemed((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <section className="page-wrap vouchers-section">
      <div className="vouchers-heading">
        <div>
          <span className="mono section-index">05 / PIT PASSES</span>
          <h2>Good for one.<br /><span>Good for you.</span></h2>
        </div>
        <p className="mono voucher-instruction">DETACH WITH CARE<br />REDEEM WHENEVER YOU LIKE</p>
      </div>
      <div className="voucher-list">
        {vouchers.map((voucher) => {
          const used = redeemed.includes(voucher.id)
          return (
            <button aria-pressed={used} className={`voucher-ticket ${used ? 'voucher-used' : ''}`} key={voucher.id} onClick={() => toggleVoucher(voucher.id)} type="button">
              <span className="voucher-serial mono">PADDOCK PASS <b>{voucher.amount}</b></span>
              <span className="voucher-main"><strong>{voucher.title}</strong><small>{voucher.note}</small></span>
              <Barcode />
              {used && <span className="redeemed-stamp">REDEEMED</span>}
              <span className="voucher-click mono">{used ? 'CLICK TO UNDO' : 'CLICK TO REDEEM'}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
