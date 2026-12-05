const BarreEmpilee = ({ titre, texte, segments }) => {
  const total = segments.reduce((somme, segment) => somme + segment.valeur, 0);
  const visibles = segments.filter((segment) => segment.valeur > 0);
  return <section className="repartition"><h2>{titre}</h2>{texte && <p>{texte}</p>}
    <div className="barre-empilee" role="img" aria-label={visibles.map(({ libelle, valeur }) => libelle + ' : ' + valeur).join(', ')}>
      {visibles.map(({ libelle, valeur, couleur }) => <span key={libelle} title={libelle + ' : ' + valeur} style={{ width: valeur / total * 100 + '%', background: couleur }} />)}
    </div>
    <div className="legende-repartition">{visibles.map(({ libelle, valeur, couleur }) => <div key={libelle}><i style={{ background: couleur }} /><span>{libelle}</span><strong>{valeur}</strong><span className="pourcentage">{Math.round(valeur / total * 100)} %</span></div>)}</div>
  </section>;
};
export default BarreEmpilee;
