import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import bornes from '../data/bornes';
import { calculerStatistiques } from '../utils/statistiques';
import ChiffresReseau from '../components/statistiques/ChiffresReseau';
import TableauGouvernorats from '../components/statistiques/TableauGouvernorats';
import BarreEmpilee from '../components/statistiques/BarreEmpilee';
import BadgeAcces from '../components/bornes/BadgeAcces';
import BadgeConfirmation from '../components/bornes/BadgeConfirmation';
import SourcesBornes from '../components/layout/SourcesBornes';
import { libellesAcces } from '../utils/acces';

const PageStatistiques = ({ maintenant }) => {
  const statistiques = calculerStatistiques(bornes, maintenant);
  const courants = [
    { libelle: 'AC', valeur: statistiques.courants.AC ?? 0, couleur: '#38566b' },
    { libelle: 'DC', valeur: statistiques.courants.DC ?? 0, couleur: '#06c92e' },
    { libelle: 'AC/DC', valeur: statistiques.courants['AC/DC'] ?? 0, couleur: '#9fe8b0' },
    { libelle: 'Non communiqué', valeur: statistiques.courants['Non communiqué'] ?? 0, couleur: '#d6dfdb' },
  ];
  const horaires = [
    { libelle: 'Publiés · ouverte 24h/24', valeur: statistiques.permanentes, couleur: '#06c92e' },
    { libelle: 'Autres horaires publiés', valeur: statistiques.total - statistiques.inconnues - statistiques.permanentes, couleur: '#9fe8b0' },
    { libelle: 'Non publiés', valeur: statistiques.inconnues, couleur: '#d6dfdb' },
  ];
  const operateurs = Object.entries(statistiques.operateurs).map(([libelle, valeur]) => ({ libelle, valeur, couleur: libelle === 'TotalEnergies' ? '#061633' : '#9fb0bf' }));
  const couleursAcces = { public: '#06c92e', abonnement: '#38566b', clients: '#9fb0bf', surDemande: '#e8c774', privee: '#d6dfdb', nonCommunique: '#a7adb5' };
  const acces = Object.entries(statistiques.acces).map(([valeur, nombre]) => ({ libelle: libellesAcces[valeur], valeur: nombre, couleur: couleursAcces[valeur] }));
  const puissantes = bornes.filter((borne) => borne.puissance === statistiques.record?.puissance);
  const villes = new Intl.ListFormat('fr', { style: 'long', type: 'conjunction' }).format(puissantes.map((borne) => borne.ville));
  const heure = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Tunis', hour: '2-digit', minute: '2-digit' }).format(maintenant);
  return <div className="conteneur page-statistiques">
    <header className="entete-statistiques"><div><h1>Le réseau en chiffres</h1><p>Lecture du réseau à partir des {statistiques.total} stations répertoriées.</p></div><span className="heure-statuts"><i /><span>Statuts calculés à <time>{heure}</time>, heure de Tunis</span></span></header>
    <ChiffresReseau bornes={bornes} statistiques={statistiques} />
    <div className="corps-statistiques"><TableauGouvernorats bornes={bornes} statistiques={statistiques} /><div className="repartitions-statistiques">
      <BarreEmpilee titre="Types de courant" segments={courants} /><BarreEmpilee titre="Accès aux bornes" segments={acces} /><BarreEmpilee titre="Horaires publiés" texte="Seuls les horaires sourcés sont affichés." segments={horaires} /><BarreEmpilee titre="Opérateurs" segments={operateurs} />
    </div></div>
    {statistiques.record && <Link className="record-reseau" to={'/bornes/' + statistiques.record.id}><div><strong>{statistiques.record.puissance}</strong><span>kW</span></div><div><small>Puissance maximale du réseau · {puissantes.length} {puissantes.length > 1 ? 'stations' : 'station'}</small><h2>{puissantes.length === 1 ? statistiques.record.nom : villes}{puissantes.every((borne) => borne.nom.includes(' A1')) ? ', sur l’autoroute A1' : ''}</h2><BadgeAcces borne={statistiques.record} /><BadgeConfirmation borne={statistiques.record} /></div><span>Voir {statistiques.record.ville}<ArrowRight size={16} /></span></Link>}
    <p className="sources-statistiques">Puissance cumulée et moyenne calculées sur {bornes.filter((borne) => borne.puissance !== null).length} stations renseignées. Les points non communiqués sont exclus du total.</p><SourcesBornes /><p className="sources-statistiques">Fiches Open Charge Map relevées le 22/11/2026, signalées comme non vérifiées récemment. L’ouverture décrit les horaires publiés de la station.</p>
  </div>;
};
export default PageStatistiques;
