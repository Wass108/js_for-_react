import { prochainChangement, statutOuverture } from '../../utils/horaires';

const BadgeOuverture = ({ borne, maintenant, court = false }) => {
  const statut = statutOuverture(borne, maintenant);
  const changement = prochainChangement(borne, maintenant);
  const libelle = statut === 'inconnu' ? (court ? 'Non publiés' : 'Horaires non publiés')
    : statut === 'ouverte' ? 'Ouverte' + (borne.horaires.type === '24/7' ? ' 24h/24' : '')
    : 'Fermée' + (changement ? ' · ' + changement.toLowerCase() : '');
  return <span className={'badge-ouverture ' + statut} title={statut === 'inconnu' ? 'Horaires non communiqués par l’opérateur' : undefined}><i aria-hidden="true" />{libelle}</span>;
};
export default BadgeOuverture;
