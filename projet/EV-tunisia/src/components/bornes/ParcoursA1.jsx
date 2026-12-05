import { Link } from 'react-router-dom';
import { distanceEntreBornes } from '../../utils/distances';
import { estimerRecharge } from '../../utils/recharge';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';

const tunis = { latitude: 36.8065, longitude: 10.1815 };
const sfax = { latitude: 34.7406, longitude: 10.7603 };

const ParcoursA1 = ({ bornes, maintenant, afficherCarte }) => {
  const rapides = bornes.filter((borne) => borne.puissance >= 50 && borne.nom.includes(' A1')).sort((premiere, seconde) => seconde.latitude - premiere.latitude);
  const etapes = [{ ville: 'Tunis', role: 'Départ', ...tunis }, ...rapides, { ville: 'Sfax', role: 'Arrivée', ...sfax }];
  return <section className="conteneur section-a1">
    <div className="titre-section"><div><h2>Tunis → Sfax par l’A1</h2><p>{rapides.length} stations rapides répertoriées sur ce trajet, du nord au sud.</p></div><button className="bouton bouton-secondaire" onClick={afficherCarte}>Afficher sur la carte</button></div>
    <div className="tableau-a1"><div className="a1-interieur">
      <div className="a1-entete"><span>Distance</span><span /><span>Étape</span><span>Puissance</span><span>20 → 80 % *</span><span>Horaires</span></div>
      {etapes.map((etape) => {
        const contenu = <><span className="distance-a1">{Math.round(distanceEntreBornes(tunis, etape))} km</span><span className="rail-a1"><i /></span>
          <div className="etape-a1"><strong>{etape.ville}</strong>{etape.id ? <><span>{etape.nom}</span><BadgeAcces borne={etape} /><BadgeConfirmation borne={etape} /></> : <span>{etape.role}</span>}</div>
          {etape.id && <><div className="charge-a1"><strong>{etape.puissance} kW</strong><span className="courant dc">{etape.courant}</span></div><span className="temps-a1">≈ {estimerRecharge(60, etape.puissance).replace('0 h ', '')}</span><BadgeOuverture borne={etape} maintenant={maintenant} court /></>}
        </>;
        return etape.id ? <Link className="a1-ligne" key={etape.id} to={'/bornes/' + etape.id}>{contenu}</Link> : <div className="a1-ligne a1-ville" key={etape.ville}>{contenu}</div>;
      })}
    </div></div>
    <p className="note-a1">Distances à vol d’oiseau depuis Tunis. * Estimation pour une batterie de 60 kWh à {rapides[0].puissance} kW.</p>
  </section>;
};
export default ParcoursA1;
