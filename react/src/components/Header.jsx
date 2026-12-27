const links = [['skuadra', 'Ekipi'], ['ndeshjet', 'Ndeshjet'], ['statistikat', 'Statistikat'],
  ['lajmet', 'Lajmet'], ['historiku', 'Historiku'], ['kontakti', 'Kontakti']]

export default function Header() {
  return (
    <header>
      {links.map(([id, name]) => <a key={id} href={'#' + id}>{name}</a>)}
    </header>
  )
}
