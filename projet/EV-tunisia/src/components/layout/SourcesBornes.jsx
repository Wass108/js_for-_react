import { dateReleve } from '../../data/sources';

const SourcesBornes = () => (
  <p className="attribution-bornes">Données de bornes : <a href="https://services.totalenergies.tn/reseau-de-bornes-de-recharges-electriques" target="_blank" rel="noreferrer">TotalEnergies Tunisie</a>, <a href="https://byd.tn/byd-borne-recharge" target="_blank" rel="noreferrer">BYD Tunisie</a>, <a href="https://openchargemap.org" target="_blank" rel="noreferrer">Open Charge Map</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>), <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>, <a href="https://charge.tn/conditions-utilisation" target="_blank" rel="noreferrer">charge.tn (CC BY 4.0)</a>.<span className="citation-charge">Source : <a href="https://charge.tn" target="_blank" rel="noreferrer">charge.tn</a> · Relevé du {dateReleve}</span></p>
);
export default SourcesBornes;
