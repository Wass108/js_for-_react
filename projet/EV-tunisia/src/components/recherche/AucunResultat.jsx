import { SearchX } from 'lucide-react';

const AucunResultat = ({ reinitialiser }) => (
  <div className="etat-vide"><SearchX size={48} color="#15803d" /><h2>Aucune borne trouvée</h2>
    <p>Essayez une autre ville ou modifiez les filtres.</p><button className="bouton" onClick={reinitialiser}>Réinitialiser les filtres</button>
  </div>
);
export default AucunResultat;
