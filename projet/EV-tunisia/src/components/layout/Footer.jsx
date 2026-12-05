import { Link } from 'react-router-dom';
import Logo from './Logo';
import { dateReleve, sourcesDonnees } from '../../data/sources';

const Footer = () => (
  <footer className="pied">
    <div className="conteneur pied-interieur">
      <div className="pied-identite"><Link to="/" className="marque" aria-label="EV Tunisia, accueil"><Logo compact className="logo-pied" /></Link><p>Une Tunisie plus verte, ensemble.</p></div>
      <div className="pied-sources">
        <div className="pied-sources-entete"><h2>Sources des données</h2><span>Relevé du {dateReleve}</span></div>
        <ul>{sourcesDonnees.map(({ nom, tag, url }) => <li key={nom}>{url
          ? <a href={url} target="_blank" rel="noreferrer">{nom}<small>{tag}</small></a>
          : <span>{nom}<small>{tag}</small></span>}</li>)}</ul>
      </div>
    </div>
    <div className="conteneur"><div className="pied-bas">
      <span>© {new Date().getFullYear()} EV Tunisia</span>
      <nav aria-label="Informations légales"><a href="#">Mentions légales</a><a href="#">Confidentialité</a><a href="#">Conditions d’utilisation des données</a></nav>
    </div></div>
  </footer>
);
export default Footer;
