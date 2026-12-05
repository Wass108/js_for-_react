import { Search, LocateFixed } from 'lucide-react';
import FiltresRapides from './FiltresRapides';
import FiltresAcces from './FiltresAcces';

const OutilsStations = ({ bornes, filtres, maintenant, tri, setTri, localiser, position }) => (
  <div className="outils-stations">
    <label className="recherche-stations"><Search size={16} strokeWidth={1.75} /><span className="sr-seul">Rechercher une station</span><input type="search" placeholder="Rechercher une station, une ville…" value={filtres.terme} onChange={(evenement) => filtres.setTerme(evenement.target.value)} /></label>
    <FiltresRapides bornes={bornes} filtres={filtres} maintenant={maintenant} />
    <label className="tri-stations"><span className="sr-seul">Trier les stations</span><select value={tri} onChange={(evenement) => setTri(evenement.target.value)}><option value="nom">Trier : nom</option><option value="puissance">Trier : puissance</option><option value="nord">Trier : du nord au sud</option>{position && <option value="distance">Trier : distance</option>}</select></label>
    <button className="proximite-stations" onClick={localiser} aria-label="À proximité" title="À proximité"><LocateFixed size={17} /></button>
    <FiltresAcces bornes={bornes} filtres={filtres} />
  </div>
);
export default OutilsStations;
