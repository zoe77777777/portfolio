import { Fragment } from 'react'
import { competences, parcours } from '../data.js'

export default function Parcours() {
  return (
    <section className="band" id="parcours">
      <div className="in cols">
        <div>
          <h2>Parcours</h2>
          <ol className="time">
            {parcours.map(({ periode, titre, lieu }) => (
              <li key={titre + lieu}>
                <b>{periode}</b>
                <div><h3>{titre}</h3><p>{lieu}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Compétences</h2>
          <dl>
            {competences.map(({ domaine, details }) => (
              <Fragment key={domaine}><dt>{domaine}</dt><dd>{details}</dd></Fragment>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
