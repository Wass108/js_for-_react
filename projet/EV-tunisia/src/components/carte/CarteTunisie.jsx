import { forwardRef } from 'react';
import { MapContainer, Pane, Polygon, TileLayer } from 'react-leaflet';
import tunisieContour from '../../data/tunisieContour';
import MarqueursCarte from './MarqueursCarte';
import DeplacementCarte from './DeplacementCarte';

const masque = [
  [[-85, -180], [-85, 180], [85, 180], [85, -180]],
  ...tunisieContour.map((contour) => contour.map(([longitude, latitude]) => [latitude, longitude])),
];
const CarteTunisie = forwardRef(function CarteTunisie({ bornes, idSelectionnee, onSelection, maintenant, centre, zoom }, ref) {
  return (
    <MapContainer center={centre ?? [35, 9.8]} zoom={zoom ?? 7} maxBounds={[[30, 7.4], [37.7, 11.8]]} minZoom={6} scrollWheelZoom={false} zoomAnimation={false}>
      <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}" maxZoom={16}
        attribution='Sources : <a href="https://www.esri.com/">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, GIS user community' />
      <Pane name="masque-pays" style={{ zIndex: 350, pointerEvents: 'none' }}>
        <Polygon positions={masque} pathOptions={{ stroke: false, fillColor: '#0b1b2b', fillOpacity: 1, fillRule: 'evenodd' }} interactive={false} />
      </Pane>
      <DeplacementCarte ref={ref} bornes={bornes} centre={centre} zoom={zoom} />
      <MarqueursCarte bornes={bornes} idSelectionnee={idSelectionnee} onSelection={onSelection} maintenant={maintenant} />
    </MapContainer>
  );
});
export default CarteTunisie;
