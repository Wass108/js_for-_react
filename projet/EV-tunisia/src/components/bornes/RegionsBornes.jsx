import { Link } from 'react-router-dom';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';

const villesDjerba = ['Aghir', 'Djerba', 'Houmt Souk', 'Mezraia'];

const regions = [
  { nom: 'Nord & Grand Tunis', gouvernorats: ['Tunis', 'Bizerte', 'Ben Arous'] },
  { nom: 'Cap Bon', gouvernorats: ['Nabeul'] },
  { nom: 'Sahel', gouvernorats: ['Sousse', 'Monastir', 'Mahdia'] },
  { nom: 'Nord-Ouest', gouvernorats: ['Le Kef', 'Jendouba'] },
  { nom: 'Sfax', gouvernorats: ['Sfax'] },
  { nom: 'Djerba', gouvernorats: [] },
  { nom: 'Sud', gouvernorats: ['Tozeur', 'Tataouine', 'Gabès', 'Médenine'] },
];

const RegionsBornes = ({ bornes, maintenant }) => (
  <section className="conteneur section-regions">
    <div className="titre-section"><div><h2>Toutes les stations</h2><p>Classées par région, du nord au sud.</p></div><Link className="bouton bouton-secondaire" to="/bornes">Rechercher et filtrer</Link></div>
    <div className="regions">
      {regions.map(({ nom, gouvernorats }) => {
        const stations = bornes.filter((borne) => nom === 'Djerba'
          ? villesDjerba.includes(borne.ville)
          : gouvernorats.includes(borne.gouvernorat) && !villesDjerba.includes(borne.ville));
        return <div className="region" key={nom}>
          <div className="region-titre"><h3>{nom}</h3><span>{stations.length} {stations.length > 1 ? 'stations' : 'station'}</span></div>
          <div className="region-stations">{stations.map((borne) => (
            <Link className="station-region" to={'/bornes/' + borne.id} key={borne.id}>
              <div><strong>{borne.ville}</strong><span className="puissance-region">{borne.puissance ?? '—'}<small>kW</small></span></div>
              <p>{borne.nom}</p><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} />
              <div className="station-region-bas"><span className={'courant ' + (borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc')}>{borne.courant ?? 'Non communiqué'}</span><BadgeOuverture borne={borne} maintenant={maintenant} /></div>
            </Link>
          ))}</div>
        </div>;
      })}
    </div>
  </section>
);
export default RegionsBornes;
