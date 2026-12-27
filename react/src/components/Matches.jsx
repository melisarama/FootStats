import { useState } from 'react'
import './Matches.css'

const matches = ['Drita FC — KF Prishtina', 'Drita FC — FC Ballkani', 'Drita FC — KF Llapi']

export default function Matches() {
  const [quantity, setQuantity] = useState(1)
  const [price, setPrice] = useState(10)
  return (
    <section id="ndeshjet">
      <h2>Ndeshjet dhe biletat</h2>
      <ul>{matches.map(m => <li key={m}>{m}</li>)}</ul>
      <p>
        <select value={price} onChange={e => setPrice(Number(e.target.value))} aria-label="Bileta">
          <option value={10}>Tribuna veriore — 10 €</option>
          <option value={15}>Tribuna jugore — 15 €</option>
          <option value={25}>VIP — 25 €</option>
        </select>{' '}
        <select value={quantity} onChange={e => setQuantity(Number(e.target.value))} aria-label="Sasia">
          {[1, 2, 3, 4, 5, 6].map(n => <option key={n}>{n}</option>)}
        </select>
      </p>
      <strong>Totali: {price * quantity} €</strong>
    </section>
  )
}
