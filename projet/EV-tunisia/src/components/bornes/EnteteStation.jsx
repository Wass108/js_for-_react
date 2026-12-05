import { Link, useNavigate } from 'react-router-dom';
import { Navigation, ArrowUpRight } from 'lucide-react';
import reseau from '../../data/bornes';
import CarteLibre from '../carte/CarteLibre';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';
import { libelleSource } from '../../utils/acces';

const EnteteStation = ({ borne, maintenant }) => {
  const navigation = useNavigate();
  return <section className="conteneur fiche-entete">
    <nav className="fil-ariane" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span><Link to="/bornes">Stations</Link><span>/</span><span>{borne.ville}</span></nav>
    <div className="fiche-hero">
      <div><div className="fiche-badges"><BadgeOuverture borne={borne} maintenant={maintenant} /><span className={'courant ' + (borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc')}>{borne.courant ?? 'Non communiqué'}</span><span>{borne.operateur}</span></div>
        <h1>{borne.nom}</h1><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /><p>{borne.ville}, gouvernorat de {borne.gouvernorat}</p>
        <div className="fiche-actions"><a className="bouton bouton-vert" href={'https://www.google.com/maps/dir/?api=1&destination=' + borne.latitude + ',' + borne.longitude} target="_blank" rel="noreferrer"><Navigation size={16} />Itinéraire</a><Link className="bouton bouton-secondaire" to={'/carte?station=' + borne.id}>Voir sur la carte</Link><a className="bouton bouton-secondaire" href={borne.source} target="_blank" rel="noreferrer">{libelleSource(borne)}<ArrowUpRight size={15} /></a></div>
      </div>
      <div className="fiche-carte-locale"><CarteLibre bornes={reseau} idSelectionnee={borne.id} onSelection={(station) => navigation('/bornes/' + station.id)} maintenant={maintenant} format="fiche" /><span className="coordonnees-fiche">{borne.latitude.toFixed(4)}° N · {borne.longitude.toFixed(4)}° E</span></div>
    </div>
  </section>;
};
export default EnteteStation;
