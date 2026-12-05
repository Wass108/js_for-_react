import { Link } from 'react-router-dom';
import CarteLibre from '../carte/CarteLibre';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';
import { libelleSource } from '../../utils/acces';
import { estimerRecharge } from '../../utils/recharge';
import { formaterHoraires } from '../../utils/horaires';

const PanneauStation = ({ borne, maintenant }) => {
  const caracteristiques = [
    ['Connecteur', borne.typePrise?.join(', ') ?? 'Non communiqué'], ['Courant', borne.courant ?? 'Non communiqué'], ['Bornes', borne.nombreBornes],
    ['Points de charge', borne.nombrePoints ?? 'Non communiqué'], ['Horaires', borne.horaires ? formaterHoraires(borne.horaires) : 'Non communiqué'], ['Tarif', 'Affiché en station'],
  ];
  return <aside className="panneau-station" aria-label="Détail de la station sélectionnée">
    <div className="mini-carte-station"><CarteLibre bornes={[borne]} idSelectionnee={borne.id} maintenant={maintenant} format="mini" /><span className="coordonnees-station">{borne.latitude.toFixed(4)}° N · {borne.longitude.toFixed(4)}° E</span></div>
    <div className="panneau-station-contenu">
      <div className="panneau-station-meta"><BadgeOuverture borne={borne} maintenant={maintenant} /><span>{borne.operateur}</span></div>
      <h2><Link to={'/bornes/' + borne.id}>{borne.nom}</Link></h2><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /><p className="ville-panneau">{borne.ville}, gouvernorat de {borne.gouvernorat}</p>
      <div className="puissance-panneau"><strong>{borne.puissance ?? '—'}</strong><span>kW max.</span><small>{borne.puissance === null ? 'Puissance non communiquée' : borne.detailPuissance ?? borne.courant + ' ' + borne.puissance + ' kW'}</small></div>
      <dl>{caracteristiques.map(([libelle, valeur]) => <div key={libelle}><dt>{libelle}</dt><dd className={typeof valeur === 'number' ? 'nombre' : undefined}>{valeur}</dd></div>)}</dl>
      {borne.sourceHoraires && <a className="source-horaires-panneau" href={borne.sourceHoraires} target="_blank" rel="noreferrer">Source des horaires</a>}
      <div className="recharge-panneau"><div><span>Recharge 20 → 80 % · batterie 60 kWh</span><small>Estimation à puissance max.</small></div><strong>{estimerRecharge(60, borne.puissance).replace('0 h ', '')}</strong></div>
      <div className="actions-panneau"><a className="bouton bouton-vert" href={'https://www.google.com/maps/dir/?api=1&destination=' + borne.latitude + ',' + borne.longitude} target="_blank" rel="noreferrer">Itinéraire</a><a className="bouton bouton-secondaire" href={borne.source} target="_blank" rel="noreferrer">{libelleSource(borne)}</a></div>
      <Link className="fiche-complete" to={'/bornes/' + borne.id}>Fiche complète →</Link>
    </div>
  </aside>;
};
export default PanneauStation;
