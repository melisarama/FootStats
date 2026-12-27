import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Squad from './components/Squad.jsx'
import Matches from './components/Matches.jsx'
import Stats from './components/Stats.jsx'
import News from './components/News.jsx'
import History from './components/History.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Squad /><Matches /><Stats /><News /><History /><Contact />
      </main>
      <Footer />
    </>
  )
}