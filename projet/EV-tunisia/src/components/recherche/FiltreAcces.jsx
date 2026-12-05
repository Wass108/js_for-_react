import { filtrerParAcces } from '../../utils/filtres';

const FiltreAcces = ({ bornes, acces, setAcces }) => {
  const choix = [
    { valeur: 'tous', libelle: 'Toutes' },
    { valeur: 'public', libelle: 'Publiques' },
    { valeur: 'nonPublic', libelle: 'Non publiques' },
  ].map((choix) => ({ ...choix, nombre: filtrerParAcces(bornes, choix.valeur).length }));
  return <fieldset className="choix-acces"><legend>Accès</legend><div className="segments" aria-label="Accès aux stations">
    {choix.map(({ valeur, libelle, nombre }) => <button type="button" key={valeur} aria-pressed={acces === valeur} onClick={() => setAcces(valeur)}>{libelle}<span>{nombre}</span></button>)}
  </div></fieldset>;
};
export default FiltreAcces;
