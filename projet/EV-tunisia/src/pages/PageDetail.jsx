import { Link, useParams } from 'react-router-dom';
import bornes from '../data/bornes';
import DetailBorne from '../components/bornes/DetailBorne';
import StationsProches from '../components/bornes/StationsProches';
import { bornesProches } from '../utils/distances';

const PageDetail = ({ maintenant }) => {
  const { id } = useParams();
  const borne = bornes.find((station) => station.id === Number(id));
  if (!borne) return <div className="conteneur page etat-vide"><h1>Station introuvable</h1><Link className="bouton" to="/bornes">Retour aux stations</Link></div>;
  return <>
    <DetailBorne key={borne.id} borne={borne} maintenant={maintenant} />
    <StationsProches bornes={bornesProches(bornes, borne)} maintenant={maintenant} />
  </>;
};
export default PageDetail;
