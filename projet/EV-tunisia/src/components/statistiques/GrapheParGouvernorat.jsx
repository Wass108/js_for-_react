const GrapheParGouvernorat = ({ titre, valeurs, unite }) => {
  const maximum = Math.max(0, ...Object.values(valeurs));
  const groupes = Object.entries(valeurs).sort(([premierNom, premiere], [secondNom, seconde]) =>
    seconde - premiere || premierNom.localeCompare(secondNom, 'fr'),
  );
  return <section className="graphe-barres"><h2>{titre}</h2>
    <div className="barres">{groupes.map(([nom, valeur]) => <div className="ligne-barre" key={nom}>
      <span>{nom}</span><div className="piste-barre"><i style={{ width: `${maximum ? valeur / maximum * 100 : 0}%` }} /></div><strong>{valeur}{unite && ` ${unite}`}</strong>
    </div>)}</div>
  </section>;
};
export default GrapheParGouvernorat;
