import { Fragment } from 'react'
import { profil } from '../data.js'
import LienExterne from './LienExterne.jsx'

export default function Contact() {
  const { email, telephone, whatsapp, github } = profil
  return (
    <footer className="band" id="contact">
      <div className="in">
        <h2>Parlons de votre projet</h2>
        <a className="mail" href={`mailto:${email}`}>{email}</a>
        <ul>
          <li>Téléphone <a href={telephone.lien}>{telephone.texte}</a></li>
          <li>WhatsApp <LienExterne href={whatsapp.lien}>{whatsapp.texte}</LienExterne></li>
          <li>
            GitHub{' '}
            {github.map((compte, i) => (
              <Fragment key={compte}>
                {i > 0 && ' et '}
                <LienExterne href={`https://github.com/${compte}`}>{compte}</LienExterne>
              </Fragment>
            ))}
          </li>
        </ul>
      </div>
    </footer>
  )
}
