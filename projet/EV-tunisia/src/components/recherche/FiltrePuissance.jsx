const puissances = [
  { valeur: 0, libelle: 'Toutes' },
  { valeur: 22, libelle: '≥ 22 kW' },
  { valeur: 50, libelle: '≥ 50 kW (rapide DC)' },
];

const FiltrePuissance = ({ puissanceMin, setPuissanceMin }) => (
  <fieldset className="filtre-puissance"><legend>Puissance</legend>
    <div className="choix-puissance">{puissances.map(({ valeur, libelle }) => (
      <label key={valeur}><input type="radio" name="puissance" value={valeur} checked={puissanceMin === valeur} onChange={() => setPuissanceMin(valeur)} /><span>{libelle}</span></label>
    ))}</div>
  </fieldset>
);
export default FiltrePuissance;
