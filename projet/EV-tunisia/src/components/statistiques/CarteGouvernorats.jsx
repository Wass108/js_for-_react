import { useState } from 'react';
import TunisieSvg from '../carte/TunisieSvg';
import { centresParGouvernorat } from '../../utils/statistiques';
import { versScene } from '../../utils/projection';

const CarteGouvernorats = ({ bornes }) => {
  const gouvernorats = centresParGouvernorat(bornes);
  const maximum = Math.max(0, ...gouvernorats.map((gouvernorat) => gouvernorat.puissance));
  const [survole, setSurvole] = useState(null);
  return <section className="carte-gouvernorats"><h2>Puissance par gouvernorat</h2>
    <TunisieSvg titre="Puissance cumulée des stations par gouvernorat" enfants={gouvernorats.map((gouvernorat) => {
      const { x, z } = versScene(gouvernorat.latitude, gouvernorat.longitude);
      return <circle key={gouvernorat.nom} cx={x} cy={z} r={Math.sqrt(gouvernorat.puissance / maximum) * 2.5} className="cercle-gouvernorat" tabIndex="0"
        onMouseEnter={() => setSurvole(gouvernorat)} onMouseLeave={() => setSurvole(null)} onFocus={() => setSurvole(gouvernorat)} onBlur={() => setSurvole(null)}>
        <title>{gouvernorat.nom} : {gouvernorat.puissance} kW</title>
      </circle>;
    })} />
    <p className="info-gouvernorat" aria-live="polite">{survole ? `${survole.nom} · ${survole.puissance} kW · ${survole.nombre} stations` : 'La taille des cercles suit la puissance cumulée.'}</p>
    <p className="mention">Cercles centrés sur la moyenne des positions des stations de chaque gouvernorat.</p>
  </section>;
};
export default CarteGouvernorats;
