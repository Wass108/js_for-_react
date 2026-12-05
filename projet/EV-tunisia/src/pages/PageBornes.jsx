import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import bornes from '../data/bornes';
import OutilsStations from '../components/recherche/OutilsStations';
import TableauStations from '../components/bornes/TableauStations';
import PanneauStation from '../components/bornes/PanneauStation';
import { trierBornes } from '../utils/filtres';
import { calculerStatistiques } from '../utils/statistiques';

const PageBornes = ({ filtres, maintenant }) => {
  const [parametres] = useSearchParams();
  const [tri, setTri] = useState('nom');
  const [selectionId, setSelectionId] = useState(6);
  const [position, setPosition] = useState(null);
  const [message, setMessage] = useState('');
  const { setTerme, setStatut, setPuissanceMin, setVille, setAcces, setOperateur } = filtres;
  useEffect(() => {
    setTerme(parametres.get('recherche') ?? '');
    setStatut(parametres.get('statut') === 'ouverte' ? 'ouverte' : 'toutes');
    setPuissanceMin(parametres.get('puissance') === '50' ? 50 : 0);
    setVille('toutes');
    setAcces('tous');
    setOperateur('tous');
    setSelectionId(Number(parametres.get('station')) || 6);
  }, [parametres, setTerme, setStatut, setPuissanceMin, setVille, setAcces, setOperateur]);
  const localiser = () => {
    setMessage('Recherche de votre position…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setPosition({ latitude: coords.latitude, longitude: coords.longitude });
      setTri('distance');
      setMessage('');
    }, () => setMessage('La position n’a pas été partagée. Vous pouvez choisir un autre tri.'));
  };
  const stations = trierBornes(filtres.bornesFiltrees, tri, position);
  const selectionnee = stations.find((borne) => borne.id === selectionId) ?? stations[0];
  const statistiques = calculerStatistiques(bornes, maintenant);
  return <section className="conteneur page-stations">
    <nav className="fil-ariane" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span><span>Stations</span></nav>
    <header className="entete-stations"><div><h1>Stations de recharge</h1><p>{statistiques.total} stations · {statistiques.physiques} bornes · {statistiques.points} points de charge · {statistiques.puissance} kW cumulés</p></div><div className="choix-affichage"><span>Liste</span><Link to="/carte">Carte</Link></div></header>
    <OutilsStations bornes={bornes} filtres={filtres} maintenant={maintenant} tri={tri} setTri={setTri} localiser={localiser} position={position} />
    {message && <p className="mention" role="status">{message}</p>}
    <div className="corps-stations"><TableauStations stations={stations} total={statistiques.total} selectionId={selectionnee?.id} selectionner={setSelectionId} maintenant={maintenant} reinitialiser={filtres.reinitialiser} />
      {selectionnee && <PanneauStation borne={selectionnee} maintenant={maintenant} />}
    </div>
  </section>;
};
export default PageBornes;
