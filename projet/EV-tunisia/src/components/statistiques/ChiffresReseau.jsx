import { formaterNombre } from '../../utils/format';

const couleursGouvernorats = ['#11f231', '#06c92e', '#9fe8b0', '#e8fb88', '#c6d3dd', '#8ea3b8', '#5b6b7a'];

const repartirPuissance = (puissances) => {
  const triees = Object.entries(puissances).sort((a, b) => b[1] - a[1]);
  const premiers = triees.slice(0, 7).map(([nom, kw], index) => ({ nom, kw, couleur: couleursGouvernorats[index] }));
  const reste = triees.slice(7);
  if (!reste.length) return premiers;
  return [...premiers, { nom: reste.length + ' autres', kw: reste.reduce((total, [, kw]) => total + kw, 0), couleur: '#1d3560', autres: true }];
};

const ChiffresReseau = ({ bornes, statistiques }) => {
  const renseignees = bornes.filter((borne) => borne.puissance !== null).length;
  const segments = repartirPuissance(statistiques.puissances);
  const partOuvertes = statistiques.total ? statistiques.ouvertes / statistiques.total : 0;
  const partPubliques = statistiques.total ? statistiques.publiques / statistiques.total : 0;
  const maximum = statistiques.record?.puissance ?? 0;
  const lignes = [
    { valeur: statistiques.total, libelle: 'Stations', couleur: '#38566b' },
    { valeur: statistiques.physiques, libelle: 'Bornes physiques', couleur: '#9fb0bf' },
    { valeur: statistiques.points, libelle: <>Points de charge · <b>{formaterNombre(statistiques.points / statistiques.total)}</b> par station</>, couleur: 'var(--vert)', accent: true },
  ];
  return <div className="bento-reseau">
    <section className="bento-carte bento-puissance">
      <div className="bento-puissance-haut">
        <div><h2>Puissance cumulée installée</h2><p><strong>{statistiques.puissance}</strong><span>kW</span></p></div>
        <p className="bento-puissance-base">Calculée sur <b>{renseignees}</b> stations<br />renseignées sur {statistiques.total}</p>
      </div>
      <div>
        <h3>Répartition par gouvernorat</h3>
        <div className="bento-barre" aria-hidden="true">{segments.map(({ nom, kw, couleur }) => <i key={nom} style={{ flex: kw, background: couleur }} />)}</div>
        <ul className="bento-legende">{segments.map(({ nom, kw, couleur, autres }) => <li key={nom}><i className={autres ? 'autres' : ''} style={{ background: couleur }} /><span>{nom}</span><b>{kw}</b></li>)}</ul>
      </div>
    </section>
    <section className="bento-carte bento-ouvertes">
      <div className="bento-entete"><h2>Ouvertes maintenant</h2><span className="reseau-ouvert"><i />En direct</span></div>
      <div className="bento-ouvertes-corps">
        <div className="bento-anneau">
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" className="piste" /><circle cx="50" cy="50" r="42" className="arc" strokeDasharray={partOuvertes * 263.9 + ' 264'} /></svg>
          <div><strong>{statistiques.ouvertes}</strong><span>sur {statistiques.total}</span></div>
        </div>
        <dl><div><dt>Ouverte 24h/24</dt><dd>{statistiques.permanentes}</dd></div><div><dt>Horaires non publiés</dt><dd>{statistiques.inconnues}</dd></div></dl>
      </div>
      <p className="bento-note">Seuls les horaires sourcés permettent de calculer l’ouverture.</p>
    </section>
    <section className="bento-carte bento-maillage">
      <h2>Du site au connecteur</h2>
      {lignes.map(({ valeur, libelle, couleur, accent }) => <div className="bento-ligne" key={couleur}>
        <strong className={accent ? 'accent' : ''}>{valeur}</strong>
        <div><span>{libelle}</span><div className="bento-piste"><i style={{ width: (statistiques.points ? valeur / statistiques.points * 100 : 0) + '%', background: couleur }} /></div></div>
      </div>)}
    </section>
    <section className="bento-carte bento-acces">
      <h2>Accès aux stations</h2>
      <div className="bento-acces-corps">
        <div className="bento-donut">
          <svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="40" className="piste" /><circle cx="48" cy="48" r="40" className="arc" strokeDasharray={partPubliques * 251.3 + ' 251.3'} /></svg>
          <span>{Math.round(partPubliques * 100)} %</span>
        </div>
        <dl><div><dt><i className="publique" />Publiques</dt><dd>{statistiques.publiques}</dd></div><div><dt><i />Non publiques</dt><dd>{statistiques.nonPubliques}</dd></div></dl>
      </div>
    </section>
    <section className="bento-carte bento-moyenne">
      <h2>Puissance moyenne par station</h2>
      <p><strong>{formaterNombre(statistiques.moyenne)}</strong><span>kW</span></p>
      <div className="bento-echelle"><i style={{ left: (maximum ? statistiques.moyenne / maximum * 100 : 0) + '%' }} /></div>
      <div className="bento-graduations"><span>0</span><span>max {maximum} kW</span></div>
      <div className="bento-courants"><span><span className="courant ac">AC</span>{statistiques.courants.AC ?? 0} stations</span><span><span className="courant dc">DC</span>{statistiques.courants.DC ?? 0} stations</span></div>
    </section>
  </div>;
};
export default ChiffresReseau;
