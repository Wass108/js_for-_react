import { filtrerParOuverture } from '../../utils/filtres';

const FiltreOuverture = ({ bornes, statut, setStatut, maintenant }) => {
  const onglets = [
    { valeur: 'toutes', libelle: 'Toutes' },
    { valeur: 'ouverte', libelle: 'Ouvertes maintenant' },
    { valeur: 'fermee', libelle: 'Fermées' },
    { valeur: 'inconnu', libelle: 'Horaires inconnus' },
  ].map((onglet) => ({ ...onglet, nombre: filtrerParOuverture(bornes, onglet.valeur, maintenant).length }));
  return (
    <div className="onglets" role="group" aria-label="Ouverture des stations">
      {onglets.filter((onglet) => onglet.nombre > 0).map(({ valeur, libelle, nombre }) => (
        <button type="button" key={valeur} aria-pressed={statut === valeur} onClick={() => setStatut(valeur)}>
          {libelle} <span>{nombre}</span>
        </button>
      ))}
    </div>
  );
};
export default FiltreOuverture;
