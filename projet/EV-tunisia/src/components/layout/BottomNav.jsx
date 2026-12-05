import { NavLink } from 'react-router-dom';
import { liens } from './liens';

const BottomNav = () => (
  <nav className="navigation-mobile" aria-label="Navigation mobile">
    {liens.map(({ chemin, libelle, icone: Icone }) => (
      <NavLink key={chemin} to={chemin} end={chemin === '/'}><Icone size={21} />{libelle}</NavLink>
    ))}
  </nav>
);

export default BottomNav;
