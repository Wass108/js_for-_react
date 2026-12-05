import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import BarreRecherche from './BarreRecherche';
import FiltreOuverture from './FiltreOuverture';
import FiltrePuissance from './FiltrePuissance';
import FiltreVille from './FiltreVille';
import FiltreAcces from './FiltreAcces';
import FiltreOperateur from './FiltreOperateur';

const FiltresBornes = ({ bornes, filtres, maintenant }) => (
  <section className="filtres" aria-label="Rechercher et filtrer les stations">
    <BarreRecherche terme={filtres.terme} setTerme={filtres.setTerme} />
    <FiltreOuverture bornes={bornes} statut={filtres.statut} setStatut={filtres.setStatut} maintenant={maintenant} />
    <details className="filtres-avances">
      <summary><SlidersHorizontal size={16} strokeWidth={1.75} />Affiner la recherche</summary>
      <div className="filtres-ligne">
        <FiltrePuissance puissanceMin={filtres.puissanceMin} setPuissanceMin={filtres.setPuissanceMin} />
        <FiltreVille bornes={bornes} ville={filtres.ville} setVille={filtres.setVille} />
        <FiltreAcces bornes={bornes} acces={filtres.acces} setAcces={filtres.setAcces} />
        <FiltreOperateur bornes={bornes} operateur={filtres.operateur} setOperateur={filtres.setOperateur} />
      </div>
    </details>
    <div className="filtres-bas"><span>Heure de Tunis</span><button className="lien-bouton" onClick={filtres.reinitialiser}><RotateCcw size={14} />Réinitialiser</button></div>
  </section>
);
export default FiltresBornes;
