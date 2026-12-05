import { Search, X } from 'lucide-react';

const BarreRecherche = ({ terme, setTerme }) => (
  <div className="champ-recherche">
    <label className="sr-seul" htmlFor="recherche">Rechercher une borne ou une ville</label>
    <Search size={20} aria-hidden="true" />
    <input id="recherche" type="search" placeholder="Rechercher une borne ou une ville…" value={terme} onChange={(evenement) => setTerme(evenement.target.value)} />
    {terme && <button type="button" className="bouton-icone" aria-label="Vider la recherche" onClick={() => setTerme('')}><X size={18} /></button>}
  </div>
);
export default BarreRecherche;
