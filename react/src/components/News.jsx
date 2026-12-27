import './News.css'

const news = [
  { title: 'Deklaratat para ndeshjes me Ballkanin', img: 'lajmi-1.jpg' },
  { title: 'Drita nis përgatitjet', img: 'lajmi-2.jpg' },
  { title: 'Drita shkruan historinë!', img: 'lajmi-3.jpg' },
]

export default function News() {
  return (
    <section id="lajmet">
      <h2>Lajmet e fundit</h2>
      <div className="grid">
        {news.map(n => (
          <article className="card" key={n.title}>
            <img src={'/' + n.img} alt="" /><h3>{n.title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
