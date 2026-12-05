import { useEffect, useRef } from 'react';
import { Marker, Popup } from 'react-leaflet';
import { divIcon } from 'leaflet';
import { Link } from 'react-router-dom';
import BadgeOuverture from '../bornes/BadgeOuverture';
import BadgeAcces from '../bornes/BadgeAcces';
import BadgeConfirmation from '../bornes/BadgeConfirmation';
import { libellesAcces } from '../../utils/acces';
import { svgAide, svgCadenas } from './cadenas';
import { statutOuverture } from '../../utils/horaires';
import { formaterPuissance } from '../../utils/format';

const MarqueurBorne = ({ borne, selectionnee, onSelection, maintenant }) => {
  const marqueur = useRef(null);
  useEffect(() => { if (selectionnee) marqueur.current.openPopup(); }, [selectionnee]);
  const taille = selectionnee ? 36 : 28;
  const icone = divIcon({
    className: 'marqueur-conteneur',
    html: `<span class="marqueur ${statutOuverture(borne, maintenant)} ${selectionnee ? 'marqueur-selectionne' : ''} ${borne.acces !== 'public' ? 'restreint' : ''}">${borne.acces === 'nonCommunique' ? svgAide : borne.acces !== 'public' ? svgCadenas : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-13h-7z" /></svg>'}</span>`,
    iconSize: [taille, taille], iconAnchor: [taille / 2, taille / 2], popupAnchor: [0, -20],
  });
  return (
    <Marker ref={marqueur} position={[borne.latitude, borne.longitude]} icon={icone} title={borne.nom + (borne.acces !== 'public' ? ' · ' + libellesAcces[borne.acces] : '')} eventHandlers={{ click: () => onSelection(borne) }}>
      <Popup autoPan={false}><div className="popup-borne"><h3>{borne.nom}</h3><BadgeAcces borne={borne} /><BadgeConfirmation borne={borne} /><p>{borne.ville} · {borne.operateur}</p>
        <p className="popup-puissance">{formaterPuissance(borne.puissance)} · {borne.courant ?? 'Non communiqué'}</p>
        <BadgeOuverture borne={borne} maintenant={maintenant} /><Link className="lien-texte" to={`/bornes/${borne.id}`}>Fiche</Link>
      </div></Popup>
    </Marker>
  );
};
export default MarqueurBorne;
