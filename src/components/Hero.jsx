import { accueil, profil } from '../data.js'
import Telephone from './Telephone.jsx'

export default function Hero() {
  return (
    <section className="band hero" id="haut">
      <div className="in">
        <div className="intro">
          <img className="photo" src={profil.photo} width="460" height="460" alt={`Portrait de ${profil.nom}`} />
          <h1>{profil.titre}</h1>
          <p className="lede">{profil.presentation}</p>
          <ul className="apps">
            {accueil.applis.map(({ nom, lien, logo }) => (
              <li key={nom}>
                <a href={lien}><img src={logo} alt="" width="64" height="64" />{nom}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="scene">
          {accueil.ecrans.map((ecran) => <Telephone key={ecran.src} {...ecran} />)}
        </div>
      </div>
    </section>
  )
}
