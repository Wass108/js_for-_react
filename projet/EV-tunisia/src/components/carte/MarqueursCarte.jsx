import { useState } from 'react';
import { Marker, useMap, useMapEvents } from 'react-leaflet';
import { divIcon } from 'leaflet';
import MarqueurBorne from './MarqueurBorne';

const MarqueursCarte = ({ bornes, idSelectionnee, onSelection, maintenant }) => {
  const carte = useMap();
  const [, setZoom] = useState(carte.getZoom());
  useMapEvents({ zoomend: () => setZoom(carte.getZoom()) });
  const groupes = bornes.reduce((regroupements, borne) => {
    const point = carte.latLngToLayerPoint([borne.latitude, borne.longitude]);
    const voisin = regroupements.find((groupe) => groupe.point.distanceTo(point) < 40);
    return voisin ? regroupements.map((groupe) => groupe === voisin ? { ...groupe, bornes: [...groupe.bornes, borne] } : groupe)
      : [...regroupements, { point, bornes: [borne] }];
  }, []);
  return groupes.map((groupe) => {
    const borne = groupe.bornes[0];
    if (groupe.bornes.length === 1) return <MarqueurBorne key={borne.id} borne={borne} selectionnee={borne.id === idSelectionnee} onSelection={onSelection} maintenant={maintenant} />;
    const icone = divIcon({ className: 'groupe-conteneur', html: `<span class="groupe-marqueurs">${groupe.bornes.length}</span>`, iconSize: [32, 32], iconAnchor: [16, 16] });
    return <Marker key={groupe.bornes.map((station) => station.id).join('-')} position={[borne.latitude, borne.longitude]} icon={icone}
      title={`${groupe.bornes.length} stations — zoomer`} eventHandlers={{ click: () => carte.fitBounds(groupe.bornes.map((station) => [station.latitude, station.longitude]), { padding: [60, 60], maxZoom: 14, animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches }) }} />;
  });
};
export default MarqueursCarte;
