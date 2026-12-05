import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import bornes from '../data/bornes';
import { calculerStatistiques } from '../utils/statistiques';
import { rechercherBornes } from '../utils/filtres';
import CarteAccueil from '../components/carte/CarteAccueil';
import ParcoursA1 from '../components/bornes/ParcoursA1';
import RegionsBornes from '../components/bornes/RegionsBornes';
  
const Accueil = ({ maintenant }) => {
  const statistiques = calculerStatistiques(bornes, maintenant);
  const [requete, setRequete] = useState('');
  const carte = useRef(null);
  const navigation = useNavigate();
  const raccourcis = [
    { libelle: 'Charge rapide ≥ 50 kW', nombre: statistiques.rapides, recherche: 'puissance=50' },
    { libelle: 'Ouvertes maintenant', nombre: statistiques.ouvertes, recherche: 'statut=ouverte' },
    ...['Sousse', 'Nabeul'].map((ville) => ({ libelle: ville, nombre: rechercherBornes(bornes, ville).length, recherche: 'recherche=' + encodeURIComponent(ville) })),
  ];
  const rechercher = (evenement) => { evenement.preventDefault(); navigation('/bornes?recherche=' + encodeURIComponent(requete)); };
  const afficherA1 = () => { carte.current.afficherA1(); window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); };
  return <>
    <section className="conteneur hero">
      <div className="hero-texte">
        <div className="etat-reseau"><span className="reseau-ouvert"><i />{statistiques.ouvertes} {statistiques.ouvertes > 1 ? 'ouvertes' : 'ouverte'}</span><span>{statistiques.total} stations · {Object.keys(statistiques.gouvernorats).length} gouvernorats</span></div>
        <h1>Le réseau de recharge tunisien, <span>station par station.</span></h1>
        <p>Puissance, connecteurs, horaires publiés et itinéraires pour les {statistiques.total} stations répertoriées. Des données sourcées, jamais supposées.</p>
        <form className="recherche-hero" onSubmit={rechercher}><label><MapPin size={18} strokeWidth={1.75} /><span className="sr-seul">Ville, station ou opérateur</span><input type="search" placeholder="Ville, station ou opérateur" value={requete} onChange={(evenement) => setRequete(evenement.target.value)} /></label><button type="submit">Rechercher</button></form>
        <div className="raccourcis">{raccourcis.map(({ libelle, nombre, recherche }) => <Link key={libelle} to={'/bornes?' + recherche}>{libelle}<span>{nombre}</span></Link>)}</div>
        <div className="chiffres-hero"><span><b>{statistiques.total}</b> stations</span><span><b>{statistiques.points}</b> points de charge</span><span><b>{statistiques.puissance} kW</b> installés</span><span><b>{statistiques.rapides}</b> stations rapides</span></div>
      </div>
      <CarteAccueil ref={carte} bornes={bornes} maintenant={maintenant} />
    </section>
    <ParcoursA1 bornes={bornes} maintenant={maintenant} afficherCarte={afficherA1} />
    <RegionsBornes bornes={bornes} maintenant={maintenant} />
    <section className="conteneur section-donnees"><div><h2>À propos des données</h2>
      <p>Coordonnées et caractéristiques issues de TotalEnergies Tunisie, BYD / Helios, Open Charge Map et charge.tn. Les conditions d’accès sont indiquées pour chaque station.</p>
      <p>Les horaires de Sousse 1 sont publiés sur OpenStreetMap : 24h/24. Les autres stations ne sont pas supposées ouvertes.</p>
      <p>L’ouverture d’une station n’indique pas l’état ni l’occupation des connecteurs. Le tarif est affiché sur place.</p>
    </div></section>
  </>;
};
export default Accueil;
