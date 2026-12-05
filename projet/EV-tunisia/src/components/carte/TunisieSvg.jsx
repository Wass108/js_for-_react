import { cheminsTunisie, vueSvg } from '../../utils/carte';

const TunisieSvg = ({ enfants, titre, cadre = vueSvg }) => (
  <svg className="tunisie-svg" viewBox={cadre} preserveAspectRatio="xMidYMid meet" role="img" aria-label={titre}>
    {cheminsTunisie.map((chemin, position) => <path key={position} d={chemin} className="silhouette-pays" />)}
    {enfants}
  </svg>
);
export default TunisieSvg;
