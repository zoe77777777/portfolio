import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Realisations from './components/Realisations.jsx'
import Parcours from './components/Parcours.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  // Ouvre la bonne section quand l'adresse contient une ancre (ex. /#contact)
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero />
        <Realisations />
        <Parcours />
      </main>
      <Contact />
    </>
  )
}
