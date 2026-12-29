import Icone from './Icone.jsx'
import LienExterne from './LienExterne.jsx'
import Telephone from './Telephone.jsx'

export default function Carte({ id, nom, couleur, logo, textes, technos, liens, note, statut, ecrans, capture, embleme }) {
  return (
    <article className={`card ${couleur}`} id={id}>
      <div className="txt">
        {logo && (
          <img className={logo.rond ? 'logo round' : 'logo'} loading="lazy" src={logo.src} alt={logo.alt} width="80" height="80" />
        )}
        <h3>{nom}</h3>
        {textes.map((texte) => <p key={texte}>{texte}</p>)}
        <p className="tech">{technos}</p>
        <p className="links">
          {liens.map(({ texte, icone, url }) => (
            <LienExterne key={url} className="btn" href={url}><Icone nom={icone} />{texte}</LienExterne>
          ))}
          {note && <span className="note">{note}</span>}
          {statut && <span className="status">{statut}</span>}
        </p>
      </div>
      {ecrans && (
        <div className="tels">
          {ecrans.map((ecran) => <Telephone key={ecran.src} {...ecran} differe />)}
        </div>
      )}
      {capture && <img className="shot" loading="lazy" src={capture.src} alt={capture.alt} width="1200" height="750" />}
      {embleme && <img className="bee" loading="lazy" src={embleme.src} alt={embleme.alt} width="225" height="225" />}
    </article>
  )
}
