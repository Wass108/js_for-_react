import { SlidersHorizontal } from 'lucide-react';
import FiltreAcces from './FiltreAcces';
import FiltreOperateur from './FiltreOperateur';

const FiltresAcces = ({ bornes, filtres }) => (
  <details className="affiner-acces"><summary><SlidersHorizontal size={15} strokeWidth={1.75} />Affiner la recherche</summary>
    <FiltreAcces bornes={bornes} acces={filtres.acces} setAcces={filtres.setAcces} />
    <FiltreOperateur bornes={bornes} operateur={filtres.operateur} setOperateur={filtres.setOperateur} />
  </details>
);
export default FiltresAcces;
