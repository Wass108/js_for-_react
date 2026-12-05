import { statutOuverture } from '../../utils/horaires';
import BadgeAcces from '../bornes/BadgeAcces';
import BadgeConfirmation from '../bornes/BadgeConfirmation';

const ListeCarte = ({ bornes, idSelectionnee, centrer, maintenant, reinitialiser }) => (
  <div className="resultats-carte">
    {bornes.map((borne) => {
      const statut = statutOuverture(borne, maintenant);
      return <button className={'borne-compacte' + (borne.id === idSelectionnee ? ' selectionnee' : '')} key={borne.id} onClick={() => centrer(borne)} aria-label={'Centrer sur ' + borne.nom} aria-pressed={borne.id === idSelectionnee}>
        <span className="puissance-compacte"><strong>{borne.puissance ?? '—'}</strong><small>kW</small></span>
        <span className="nom-compact"><strong>{borne.ville}</strong><span>{borne.nom}</span><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /></span>
        <i className={'point-ouverture ' + statut} role="img" aria-label={statut === 'ouverte' ? 'Ouverte' : statut === 'fermee' ? 'Fermée' : 'Horaires non publiés'} />
      </button>;
    })}
    {!bornes.length && <div className="etat-vide"><h2>Aucune station</h2><p>Modifiez la recherche ou les filtres.</p><button className="bouton bouton-secondaire" onClick={reinitialiser}>Réinitialiser</button></div>}
  </div>
);
export default ListeCarte;
