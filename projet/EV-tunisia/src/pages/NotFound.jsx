import { Link } from 'react-router-dom';
import Logo from '../components/layout/Logo';

const NotFound = () => (
  <div className="conteneur page etat-vide">
    <Logo className="logo-erreur" />
    <h1>Page introuvable</h1><Link className="bouton" to="/">Retour à l’accueil</Link>
  </div>
);
export default NotFound;
