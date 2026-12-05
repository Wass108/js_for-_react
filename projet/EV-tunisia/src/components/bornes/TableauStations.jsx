import { ChevronRight } from 'lucide-react';
import BadgeOuverture from './BadgeOuverture';
import BadgeAcces from './BadgeAcces';
import BadgeConfirmation from './BadgeConfirmation';

const TableauStations = ({ stations, total, selectionId, selectionner, maintenant, reinitialiser }) => {
  const puissanceMax = stations.filter((borne) => borne.puissance !== null).reduce((maximum, borne) => Math.max(maximum, borne.puissance), 0);
  return (
    <div className="tableau-stations">
      <div className="stations-defilantes"><div className="stations-interieur">
        <div className="stations-entete"><span>Puissance</span><span>Station</span><span>Courant</span><span>Points</span><span>Statut</span><span /></div>
        {stations.map((borne) => <button key={borne.id} className={'ligne-tableau-station' + (borne.id === selectionId ? ' selectionnee' : '')} aria-pressed={borne.id === selectionId} onClick={() => selectionner(borne.id)}>
          <span className="puissance-tableau"><span><strong>{borne.puissance ?? '—'}</strong> kW</span>{borne.puissance !== null && <i><b style={{ width: borne.puissance / puissanceMax * 100 + '%', background: borne.puissance >= 50 ? 'var(--vert)' : '#9fb0bf' }} /></i>}</span>
          <span className="nom-tableau"><strong>{borne.nom}</strong><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /><span>{borne.ville} · {borne.operateur}</span></span>
          <span className={'courant ' + (borne.courant === null ? 'inconnu' : borne.courant === 'AC' ? 'ac' : 'dc')}>{borne.courant ?? 'Non communiqué'}</span>
          <span className="points-tableau">{borne.nombrePoints ?? 'Non communiqué'}</span>
          <BadgeOuverture borne={borne} maintenant={maintenant} /><ChevronRight size={16} strokeWidth={2} />
        </button>)}
      </div></div>
      {!stations.length && <div className="etat-vide"><h2>Aucune station ne correspond</h2><p>Essayez une autre ville ou retirez un filtre.</p><button className="bouton bouton-secondaire" onClick={reinitialiser}>Réinitialiser les filtres</button></div>}
      <div className="stations-pied"><span aria-live="polite">{stations.length} {stations.length > 1 ? 'stations' : 'station'} sur {total}</span><span>Statuts calculés à l’heure de Tunis · <time>{new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Tunis', hour: '2-digit', minute: '2-digit' }).format(maintenant)}</time></span></div>
    </div>
  );
};
export default TableauStations;
