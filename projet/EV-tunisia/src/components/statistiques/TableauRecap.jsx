import { bornesParGouvernorat, calculerStatistiques } from '../../utils/statistiques';
import { formaterPuissance } from '../../utils/format';

const TableauRecap = ({ bornes, maintenant }) => (
  <section className="tableau-reseau"><h2>Le réseau par gouvernorat</h2><div className="tableau-defilant"><table>
    <thead><tr>{['Gouvernorat', 'Stations', 'Ouvertes', 'Puissance cumulée', 'Points de charge'].map((titre) => <th key={titre} scope="col">{titre}</th>)}</tr></thead>
    <tbody>{Object.keys(bornesParGouvernorat(bornes)).sort().map((gouvernorat) => {
      const statistiques = calculerStatistiques(bornes.filter((borne) => borne.gouvernorat === gouvernorat), maintenant);
      return <tr key={gouvernorat}><th scope="row">{gouvernorat}</th><td>{statistiques.total}</td><td>{statistiques.ouvertes}</td><td>{formaterPuissance(statistiques.puissance)}</td><td>{statistiques.points}</td></tr>;
    })}</tbody>
  </table></div></section>
);
export default TableauRecap;
