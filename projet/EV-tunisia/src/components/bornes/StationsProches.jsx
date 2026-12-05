import { Link } from 'react-router-dom';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';
import { formaterNombre } from '../../utils/format';

const StationsProches = ({ bornes, maintenant }) => (
  <section className="conteneur stations-proches">
    <div className="titre-section"><div><h2>À proximité</h2><p>Distances à vol d’oiseau depuis cette station.</p></div></div>
    <div className="grille-proximite">{bornes.map((borne) => <Link className="station-region station-proche" key={borne.id} to={'/bornes/' + borne.id}>
      <div><strong>{borne.ville}</strong><span className="distance-proche">{formaterNombre(borne.distance)} km</span></div><p>{borne.nom}</p><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} />
      <div className="station-region-bas"><span className="charge-proche">{borne.puissance ?? '—'} kW<span className={'courant ' + (borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc')}>{borne.courant ?? 'Non communiqué'}</span></span><BadgeOuverture borne={borne} maintenant={maintenant} /></div>
    </Link>)}</div>
  </section>
);
export default StationsProches;
