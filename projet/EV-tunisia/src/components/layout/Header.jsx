import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Logo from './Logo';
import Navbar from './Navbar';

const Header = () => {
  const navigation = useNavigate();
  useEffect(() => {
    const raccourci = (evenement) => {
      const cible = evenement.target;
      if (evenement.key !== '/' || evenement.ctrlKey || evenement.metaKey || evenement.altKey) return;
      if (cible.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(cible.tagName)) return;
      evenement.preventDefault();
      navigation('/bornes');
      let essais = 0;
      const focaliser = () => {
        const champ = document.querySelector('main input[type="search"]');
        if (champ) champ.focus();
        else if (++essais < 30) requestAnimationFrame(focaliser);
      };
      requestAnimationFrame(focaliser);
    };
    addEventListener('keydown', raccourci);
    return () => removeEventListener('keydown', raccourci);
  }, [navigation]);
  return <header className="entete">
    <a className="evitement" href="#contenu">Aller au contenu</a>
    <div className="conteneur entete-interieur">
      <Link to="/" className="marque" aria-label="EV Tunisia, accueil"><Logo compact /></Link>
      <Navbar />
      <Link className="recherche-entete" to="/bornes" aria-label="Rechercher une station (raccourci /)"><Search size={16} strokeWidth={1.75} /><span>Ville, station, opérateur…</span><kbd>/</kbd></Link>
    </div>
  </header>;
};
export default Header;
