import { operateursUniques } from '../../utils/filtres';

const FiltreOperateur = ({ bornes, operateur, setOperateur }) => (
  <div className="filtre-operateur"><label htmlFor="filtre-operateur">Opérateur</label><select id="filtre-operateur" value={operateur} onChange={(evenement) => setOperateur(evenement.target.value)}>
    <option value="tous">Tous les opérateurs</option>
    {operateursUniques(bornes).map((nom) => <option key={nom} value={nom}>{nom}</option>)}
  </select></div>
);
export default FiltreOperateur;
