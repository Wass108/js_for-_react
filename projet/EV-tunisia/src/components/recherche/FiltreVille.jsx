import { villesUniques } from '../../utils/filtres';

const FiltreVille = ({ bornes, ville, setVille }) => (
  <div className="filtre-ville"><label htmlFor="ville">Ville</label>
    <select id="ville" value={ville} onChange={(evenement) => setVille(evenement.target.value)}>
      <option value="toutes">Toutes les villes</option>
      {villesUniques(bornes).map((nom) => <option key={nom} value={nom}>{nom}</option>)}
    </select>
  </div>
);
export default FiltreVille;
