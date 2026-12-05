import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crosshair, Plus, Minus } from 'lucide-react';
import CarteLibre from './CarteLibre';
import BadgeOuverture from '../bornes/BadgeOuverture';
import BadgeAcces from '../bornes/BadgeAcces';
import BadgeConfirmation from '../bornes/BadgeConfirmation';

const CarteAccueil = forwardRef(function CarteAccueil({ bornes, maintenant }, ref) {
  const carte = useRef(null);
  const [selectionId, setSelectionId] = useState(6);
  const [vue, setVue] = useState('2d');
  const [sansWebgl, setSansWebgl] = useState(false);
  const [trajetA1, setTrajetA1] = useState(0);
  const [altitude, setAltitude] = useState(null);
  const selectionnee = bornes.find((borne) => borne.id === selectionId);
  useImperativeHandle(ref, () => ({ afficherA1: () => { setSelectionId(3); setVue('2d'); setTrajetA1((trajet) => trajet + 1); } }));
  return <div className="carte-hero">
    <CarteLibre ref={carte} bornes={bornes} maintenant={maintenant} idSelectionnee={selectionId} onSelection={(borne) => setSelectionId(borne.id)} onAltitude={setAltitude} vue={vue} trajetA1={trajetA1} onErreur={() => { setSansWebgl(true); setVue('2d'); }} />
    <div className="outils-carte-hero">
      <div className="segments-carte" aria-label="Vue de la carte">{['2d', '3d'].map((choix) => <button key={choix} aria-pressed={vue === choix} disabled={choix === '3d' && sansWebgl} onClick={() => setVue(choix)}>{choix.toUpperCase()}</button>)}</div>
      <div className="zoom-carte"><button aria-label="Zoomer" onClick={() => carte.current.zoomer(1)}><Plus size={17} /></button><button aria-label="Dézoomer" onClick={() => carte.current.zoomer(-1)}><Minus size={17} /></button><button aria-label="Recentrer" onClick={() => carte.current.recentrer()}><Crosshair size={15} /></button></div>
    </div>
    <div className="legende-hero"><span><i className="ouverte" />Ouverte</span><span><i />Horaires non publiés</span><span><i className="rapide" />≥ 50 kW</span>{vue === '3d' && <span className="aide-3d">Clic droit pour pivoter</span>}</div>
    <div className="station-hero">
      <div><div className="station-hero-meta"><BadgeOuverture borne={selectionnee} maintenant={maintenant} /><span>{selectionnee.ville}{selectionnee.gouvernorat !== selectionnee.ville && ' · ' + selectionnee.gouvernorat}</span></div>
        <h2>{selectionnee.nom}</h2><BadgeAcces borne={selectionnee} /><BadgeConfirmation borne={selectionnee} /><div className="station-hero-charge"><span><b>{selectionnee.puissance ?? '—'} kW</b> {selectionnee.courant ?? 'Non communiqué'}</span><span>{selectionnee.typePrise?.join(', ') ?? 'Non communiqué'}</span><span>{selectionnee.nombrePoints === null ? 'Points : Non communiqué' : selectionnee.nombrePoints + ' points'}</span></div>
        {vue === '3d' && altitude !== null && <p className="altitude-station">Altitude du terrain : <strong>{altitude} m</strong></p>}
        {vue === '3d' && <p className="maquette-indicative">Maquette indicative — disposition réelle non publiée</p>}
      </div><Link className="bouton" to={'/bornes/' + selectionnee.id}>Voir la fiche</Link>
    </div>
  </div>;
});
export default CarteAccueil;
