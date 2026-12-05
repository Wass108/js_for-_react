import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';
import { formaterNombre } from '../../utils/format';

const CarteBorne = ({ borne, maintenant }) => (
  <article className="carte-borne">
    <Link className="ligne-station" to={`/bornes/${borne.id}`}>
      <div className="puissance-station"><strong>{borne.puissance ?? '—'}</strong><span>kW</span></div>
      <div className="identite-station">
        <h3>{borne.nom}</h3><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} />
        <p>{borne.ville} <span>·</span> {borne.operateur}</p>
        <div className="prises-station"><span className={`courant ${borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc'}`}>{borne.courant ?? 'Non communiqué'}</span>
          {borne.typePrise === null ? <span>Non communiqué</span> : borne.typePrise.map((prise) => <span key={prise}>{prise}</span>)}
          {borne.distance !== undefined && <span>{formaterNombre(borne.distance)} km</span>}
        </div>
      </div>
      <div className="etat-station"><BadgeOuverture borne={borne} maintenant={maintenant} /><ChevronRight size={20} strokeWidth={1.75} /></div>
    </Link>
  </article>
);
export default CarteBorne;
