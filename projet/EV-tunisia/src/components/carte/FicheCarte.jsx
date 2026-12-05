import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import BadgeOuverture from '../bornes/BadgeOuverture';
import BadgeAcces from '../bornes/BadgeAcces';
import BadgeConfirmation from '../bornes/BadgeConfirmation';
import { estimerRecharge } from '../../utils/recharge';
import { formaterDuree } from '../../utils/format';

const FicheCarte = ({ borne, maintenant, altitude = null, vue3d = false, onFermer }) => (
  <article className="fiche-carte" aria-label="Station sélectionnée">
    {onFermer && <button type="button" className="fermer-fiche-carte" aria-label="Fermer la fiche" onClick={onFermer}><X size={16} strokeWidth={1.75} /></button>}
    <div className="fiche-carte-badges"><BadgeOuverture borne={borne} maintenant={maintenant} /><span className={'courant ' + (borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc')}>{borne.courant ?? 'Non communiqué'}</span></div>
    <h2>{borne.nom}</h2><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /><p>{borne.ville} · {borne.operateur}</p>
    <dl><div><dt>Puissance</dt><dd>{borne.puissance ?? '—'} kW</dd></div><div><dt>Points</dt><dd>{borne.nombrePoints ?? 'Non communiqué'}</dd></div><div><dt>20 → 80 %</dt><dd>{formaterDuree(estimerRecharge(60, borne.puissance))}</dd></div></dl>
    {altitude !== null && <p className="altitude-station">Altitude du terrain : <strong>{altitude} m</strong></p>}
    {vue3d && <p className="maquette-indicative">Maquette indicative — disposition réelle non publiée</p>}
    <div className="actions-fiche-carte"><a className="bouton bouton-vert" href={'https://www.google.com/maps/dir/?api=1&destination=' + borne.latitude + ',' + borne.longitude} target="_blank" rel="noreferrer">Itinéraire</a><Link className="bouton bouton-secondaire" to={'/bornes/' + borne.id}>Voir la fiche</Link></div>
  </article>
);
export default FicheCarte;
