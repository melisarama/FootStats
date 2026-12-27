import { useRef, useState } from 'react'
import { players } from './squadPlayers.js'
import './Squad.css'

const filters = ['Të gjithë', 'Portier', 'Mbrojtës', 'Mesfushor', 'Sulmues']

function Portrait({ player }) {
  const initials = player.emri.split(' ').map(word => word[0]).join('')
  return (
    <span className="fs-face" aria-hidden="true">
      {player.foto
        ? <img src={player.foto} alt="" className={player.numri === 17 ? 'fs-wide' : ''} />
        : initials}
    </span>
  )
}

export default function Squad() {
  const [filter, setFilter] = useState('Të gjithë')
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  // Në fillim shfaqet e gjithë skuadra.
  const shown = players.filter(p => filter === 'Të gjithë' || p.pozita === filter)

  function openProfile(player) {
    setSelected(player)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <section id="skuadra" className="fs-squad" aria-labelledby="fs-title">
      <div className="fs-heading">
        <h2 id="fs-title">Skuadra</h2>
        <span aria-live="polite">{shown.length} nga {players.length} lojtarë</span>
      </div>
      <div className="fs-filters" role="group" aria-label="Filtro sipas pozitës">
        {filters.map(f => (
          <button key={f} type="button" aria-pressed={filter === f}
            onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="fs-grid">
        {shown.map(p => (
          <button key={p.numri} className="fs-card" type="button"
            aria-haspopup="dialog" onClick={() => openProfile(p)}>
            <span className="fs-number">#{p.numri}</span>
            <Portrait player={p} />
            <strong>{p.emri}</strong>
            <span>{p.pozita}</span>
            <span className="fs-link">Shiko profilin →</span>
          </button>
        ))}
      </div>

      {/* Dritarja mbyllet me ×, me Esc ose me klikim jashtë saj. */}
      <dialog ref={dialog} className="fs-dialog" aria-labelledby="fs-name"
        onClose={() => setSelected(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close() }}>
        <div className="fs-body">
          <button className="fs-close" type="button" aria-label="Mbyll profilin"
            onClick={() => dialog.current.close()}>×</button>
          {selected && (
            <>
              <Portrait player={selected} />
              <h3 id="fs-name">{selected.emri}</h3>
              <b>#{selected.numri} · {selected.pozita}</b>
              <p>{selected.shteti} · {selected.mosha} vjeç</p>
              <h4>Historia e karrierës</h4>
              <p>{selected.historia}</p>
              <a href={selected.burimi} target="_blank" rel="noreferrer">Burimi ↗</a>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}
