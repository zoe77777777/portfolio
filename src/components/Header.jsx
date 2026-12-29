import { menu, profil } from '../data.js'

export default function Header() {
  return (
    <header className="band">
      <a className="brand" href="#haut">{profil.nom}</a>
      <nav aria-label="Navigation principale">
        {menu.map(({ texte, lien }) => <a key={lien} href={lien}>{texte}</a>)}
      </nav>
    </header>
  )
}
