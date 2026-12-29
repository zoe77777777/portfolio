import { applications, arrdel, plateformesWeb } from '../data.js'
import Carte from './Carte.jsx'

export default function Realisations() {
  return (
    <section className="band" id="realisations">
      <div className="in">
        <h2>Mes réalisations</h2>
        {applications.map((projet) => <Carte key={projet.id} {...projet} />)}
        <div className="duo">
          {plateformesWeb.map((projet) => <Carte key={projet.id} {...projet} />)}
        </div>
        <Carte {...arrdel} />
      </div>
    </section>
  )
}
