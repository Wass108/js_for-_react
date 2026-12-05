import { ArrowUpRight } from 'lucide-react';
import { formaterPuissance } from '../../utils/format';
import { formaterHoraires } from '../../utils/horaires';
import { libellesAcces, descriptionsAcces } from '../../utils/acces';

const CaracteristiquesStation = ({ borne }) => {
  const lignes = [
    { libelle: 'Puissance maximale', valeur: formaterPuissance(borne.puissance), nombre: true },
    { libelle: 'Type de courant', valeur: (borne.courant ?? 'Non communiqué') + (borne.detailPuissance ? ' · ' + borne.detailPuissance : '') },
    { libelle: 'Type de charge', valeur: borne.puissance === null ? 'Non communiqué' : (borne.puissance >= 50 ? 'Rapide' : 'Normale') + ' (' + borne.courant + ')' },
    { libelle: 'Accès', valeur: libellesAcces[borne.acces], precision: descriptionsAcces[borne.acces] },
    { libelle: 'Connecteur', valeur: borne.typePrise?.join(', ') ?? 'Non communiqué' },
    { libelle: 'Bornes physiques', valeur: borne.nombreBornes, nombre: true },
    { libelle: 'Points de charge', valeur: borne.nombrePoints ?? 'Non communiqué', nombre: true },
    { libelle: 'Horaires', valeur: borne.horaires ? formaterHoraires(borne.horaires) : 'Non communiqué', lien: borne.sourceHoraires, intitule: 'Source des horaires' },
    { libelle: 'Tarif', valeur: 'Affiché en station' },
    { libelle: 'Opérateur', valeur: borne.operateur, lien: borne.source, intitule: 'Source' },
    { libelle: 'Coordonnées GPS', valeur: borne.latitude.toFixed(5) + ', ' + borne.longitude.toFixed(5), nombre: true },
  ];
  return <section className="caracteristiques-station"><h2>Caractéristiques</h2>
    <dl>{lignes.map(({ libelle, valeur, lien, intitule, nombre, precision }) => <div key={libelle}><dt>{libelle}</dt><dd className={nombre ? 'nombre' : undefined}>{valeur}{precision && <small>{precision}</small>}</dd>{lien && <a href={lien} target="_blank" rel="noreferrer">{intitule}<ArrowUpRight size={13} /></a>}</div>)}</dl>
    {borne.sourceComplementaire && <a className="source-complementaire" href={borne.sourceComplementaire} target="_blank" rel="noreferrer">{borne.sourceComplementaire.includes('openchargemap.org') ? 'Autre fiche : Open Charge Map' : 'Autre fiche : TotalEnergies Tunisie'}<ArrowUpRight size={13} /></a>}
    <p>L’ouverture de la station ne garantit ni l’état ni l’occupation d’un point de charge.</p>
  </section>;
};
export default CaracteristiquesStation;
