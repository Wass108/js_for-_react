import { NavLink } from 'react-router-dom';
import { liens } from './liens';

const Navbar = () => (
  <nav className="navigation" aria-label="Navigation principale">
    {liens.map(({ chemin, libelle }) => (
      <NavLink key={chemin} to={chemin} end={chemin === '/'}>{libelle}</NavLink>
    ))}
  </nav>
);
export default Navbar;
