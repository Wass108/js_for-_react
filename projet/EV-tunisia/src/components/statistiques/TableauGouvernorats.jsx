import { useState } from 'react';

const TableauGouvernorats = ({ bornes, statistiques }) => {
  const [metrique, setMetrique] = useState('puissance');
  const points = bornes.filter((borne) => borne.nombrePoints !== null).reduce((groupes, borne) => ({
    ...groupes, [borne.gouvernorat]: (groupes[borne.gouvernorat] ?? 0) + borne.nombrePoints,
  }), {});
  const lignes = Object.entries(statistiques.gouvernorats).map(([nom, stations]) => ({
    nom, stations, puissance: statistiques.puissances[nom], points: points[nom],
  })).sort((premiere, seconde) => seconde[metrique] - premiere[metrique] || premiere.nom.localeCompare(seconde.nom, 'fr'));
  const maximum = Math.max(...lignes.map((ligne) => ligne[metrique]));
  return <section className="tableau-gouvernorats">
    <header><h2>Par gouvernorat</h2><div className="segments" aria-label="Métrique par gouvernorat">{[{ valeur: 'stations', libelle: 'Stations' }, { valeur: 'puissance', libelle: 'Puissance' }, { valeur: 'points', libelle: 'Points' }].map(({ valeur, libelle }) => <button key={valeur} aria-pressed={metrique === valeur} onClick={() => setMetrique(valeur)}>{libelle}</button>)}</div></header>
    <div className="gouvernorats-defilants"><table>
      <thead><tr><th scope="col">Gouvernorat</th><th scope="col"><span className="sr-seul">Comparaison</span></th><th scope="col">Stations</th><th scope="col">Puissance</th><th scope="col">Points</th></tr></thead>
      <tbody>{lignes.map((ligne) => <tr key={ligne.nom}><th scope="row">{ligne.nom}</th><td><div className="piste-gouvernorat"><i style={{ width: ligne[metrique] / maximum * 100 + '%', background: ligne[metrique] === maximum ? 'var(--vert)' : '#9fb0bf' }} /></div></td>
        <td className={metrique === 'stations' ? 'colonne-active' : ''}>{ligne.stations}</td><td className={metrique === 'puissance' ? 'colonne-active' : ''}>{ligne.puissance} kW</td><td className={metrique === 'points' ? 'colonne-active' : ''}>{ligne.points}</td>
      </tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th><td /><td>{statistiques.total}</td><td>{statistiques.puissance} kW</td><td>{statistiques.points}</td></tr></tfoot>
    </table></div>
  </section>;
};
export default TableauGouvernorats;
