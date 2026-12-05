import { filtrerParOuverture } from '../../utils/filtres';

const FiltresRapides = ({ bornes, filtres, maintenant }) => {
  const statuts = [
    { valeur: 'toutes', libelle: 'Toutes' }, { valeur: 'ouverte', libelle: 'Ouvertes' },
    { valeur: 'fermee', libelle: 'Fermées' }, { valeur: 'inconnu', libelle: 'Non publiés' },
  ].map((statut) => ({ ...statut, nombre: filtrerParOuverture(bornes, statut.valeur, maintenant).length }));
  return <>
    <div className="segments" aria-label="Ouverture des stations">{statuts.filter((statut) => statut.nombre > 0).map(({ valeur, libelle, nombre }) => <button key={valeur} aria-pressed={filtres.statut === valeur} onClick={() => filtres.setStatut(valeur)}>{libelle}<span>{nombre}</span></button>)}</div>
    <div className="segments" aria-label="Puissance des stations">{[{ valeur: 0, libelle: 'Toutes puissances' }, { valeur: 50, libelle: '≥ 50 kW' }].map(({ valeur, libelle }) => <button key={valeur} aria-pressed={filtres.puissanceMin === valeur} onClick={() => filtres.setPuissanceMin(valeur)}>{libelle}</button>)}</div>
  </>;
};
export default FiltresRapides;
