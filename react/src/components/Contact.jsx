import { useState } from 'react'

export default function Contact() {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  function send(e) {
    e.preventDefault()
    if (message.trim().length < 10) return setStatus('Mesazhi duhet të ketë së paku 10 karaktere!')
    setStatus('Formulari është plotësuar me sukses!')
    setMessage('')
    e.target.reset()
  }

  return (
    <section id="kontakti">
      <h2>Na shkruani</h2>
      <form onSubmit={send}>
        <input placeholder="Emri" required minLength={2} />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Mesazhi" rows="5" maxLength="500" value={message}
          onChange={e => setMessage(e.target.value)} />
        <small>{message.length} / 500 karaktere</small>
        <button className="active">Dërgo</button>
        <p role="status">{status}</p>
      </form>
    </section>
  )
}
