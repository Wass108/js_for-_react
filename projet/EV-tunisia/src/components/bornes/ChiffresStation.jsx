const ChiffresStation = ({ borne }) => {
  const chiffres = [
    { libelle: 'Puissance maximale', valeur: borne.puissance ?? '—', unite: 'kW', note: borne.puissance === null ? 'Puissance non communiquée' : borne.detailPuissance ?? borne.courant + ' ' + borne.puissance + ' kW' },
    { libelle: 'Points de charge', valeur: borne.nombrePoints ?? 'Non communiqué', note: 'Sur ' + borne.nombreBornes + (borne.nombreBornes > 1 ? ' bornes physiques' : ' borne physique') },
    { libelle: 'Connecteur', valeur: borne.typePrise?.join(', ') ?? 'Non communiqué', note: borne.puissance === null ? 'Non communiqué' : borne.puissance >= 50 ? 'Charge rapide' : 'Charge normale' },
    { libelle: 'Horaires', valeur: borne.horaires?.type === '24/7' ? '24h/24' : borne.horaires ? 'Publiés' : 'Non communiqué', note: borne.horaires?.type === '24/7' ? 'Tous les jours · source OSM' : borne.horaires ? 'Voir les horaires ci-dessous' : 'Horaires non communiqués' },
  ];
  return <section className="conteneur fiche-chiffres"><div>{chiffres.map(({ libelle, valeur, unite, note }) => <div key={libelle}><h2>{libelle}</h2><p><strong className={valeur === 'Non communiqué' ? 'valeur-inconnue' : undefined}>{valeur}</strong>{unite && <span>{unite}</span>}</p><small>{note}</small></div>)}</div></section>;
};
export default ChiffresStation;
