import { anneauxTunisie as anneaux, monde, masqueTunisie } from './masqueTunisie';
import { pointsStations, anneauSelection } from './faisceaux';
import { sourcesRelief, satelliteFond } from './sourcesRelief';
import { couchesBatiments } from './batiments';

const tuiles = (nom) => ({
  type: 'raster', tileSize: 256,
  tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_' + nom + '/MapServer/tile/{z}/{y}/{x}'],
  attribution: 'Esri, HERE, Garmin, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, GIS user community',
});
export const styleCarte = () => ({
  version: 8,
  sources: {
    base: tuiles('Base'), reference: tuiles('Reference'),
    tunisie: { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates: anneaux.map((anneau) => [anneau]) } } },
    masque: { type: 'geojson', data: masqueTunisie() },
  },
  layers: [
    { id: 'fond', type: 'background', paint: { 'background-color': '#061633' } },
    { id: 'base', type: 'raster', source: 'base', paint: { 'raster-opacity': .72, 'raster-contrast': .15 } },
    { id: 'reference', type: 'raster', source: 'reference', paint: { 'raster-opacity': .85 } },
    { id: 'terres', type: 'fill', source: 'tunisie', paint: { 'fill-color': '#12306a', 'fill-opacity': .55 } },
    { id: 'masque', type: 'fill', source: 'masque', paint: { 'fill-color': '#061633', 'fill-opacity': .82 } },
    { id: 'contour', type: 'line', source: 'tunisie', paint: { 'line-color': '#3fae6a', 'line-opacity': .55, 'line-width': 1.2 } },
  ],
});
export const styleRelief = (bornes, cle = '') => ({
  version: 8,
  glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
  sources: {
    'satellite-fond': satelliteFond,
    ...sourcesRelief(cle),
    batiments: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '<a href="https://openfreemap.org/">OpenFreeMap</a> <a href="https://www.openmaptiles.org/">© OpenMapTiles</a> <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>' },
    'masque-relief': { type: 'geojson', data: masqueTunisie() },
    'stations-relief': { type: 'geojson', data: pointsStations(bornes), cluster: true, clusterRadius: 30, clusterMaxZoom: 7 },
    'selection-relief': { type: 'geojson', data: anneauSelection(null) },
    'ambiance-nuit': { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [monde] } } },
  },
  layers: [
    { id: 'satellite-fond', type: 'raster', source: 'satellite-fond', paint: { 'raster-saturation': .12, 'raster-contrast': .1, 'raster-fade-duration': 0, 'raster-brightness-max-transition': { duration: 0 } } },
    { id: 'satellite', type: 'raster', source: 'satellite', paint: { 'raster-saturation': .12, 'raster-contrast': .1, 'raster-fade-duration': 0, 'raster-brightness-max-transition': { duration: 0 } } },
    { id: 'ombrage', type: 'hillshade', source: 'relief-ombrage', paint: { 'hillshade-exaggeration': .6, 'hillshade-shadow-color': '#172640', 'hillshade-highlight-color': '#a7b5ae', 'hillshade-illumination-direction': 315, 'hillshade-shadow-color-transition': { duration: 0 } } },
    { id: 'voisins-relief', type: 'fill', source: 'masque-relief', paint: { 'fill-color': '#000000', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 9, .5, 10.5, 0], 'fill-antialias': false } },
    { id: 'voile-nuit', type: 'fill', source: 'ambiance-nuit', layout: { visibility: 'none' }, paint: { 'fill-color': '#020b20', 'fill-opacity': .25 } },
    { id: 'frontiere-halo', type: 'line', source: 'tunisie', paint: { 'line-color': '#11f231', 'line-width': 8, 'line-blur': 6, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 9, .35, 10.5, 0] } },
    { id: 'frontiere-relief', type: 'line', source: 'tunisie', paint: { 'line-color': '#11f231', 'line-width': 1.5, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 9, 1, 10.5, 0] } },
    { id: 'pieds-relief', type: 'circle', source: 'stations-relief', minzoom: 8, filter: ['!', ['has', 'point_count']], paint: { 'circle-color': ['get', 'couleur'], 'circle-radius': 6, 'circle-blur': 1, 'circle-opacity': .8 } },
    ...couchesBatiments(bornes),
    { id: 'selection-halo', type: 'line', source: 'selection-relief', minzoom: 8, paint: { 'line-color': ['get', 'couleur'], 'line-width': 8, 'line-blur': 5, 'line-opacity': .45, 'line-opacity-transition': { duration: 0 } } },
    { id: 'selection-anneau', type: 'line', source: 'selection-relief', minzoom: 8, paint: { 'line-color': ['get', 'couleur'], 'line-width': 2, 'line-blur': .4, 'line-opacity': .85, 'line-opacity-transition': { duration: 0 } } },
    { id: 'marqueurs-relief', type: 'symbol', source: 'stations-relief', minzoom: 8, maxzoom: 16, filter: ['!', ['has', 'point_count']], layout: { 'icon-image': ['get', 'icone'], 'icon-size': ['get', 'taille'], 'icon-pitch-alignment': 'viewport', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'icon-ignore-placement': true }, paint: { 'icon-opacity': ['step', ['zoom'], 1, 15.000001, 0], 'icon-opacity-transition': { duration: 0 } } },
    { id: 'marqueurs-flottants', type: 'symbol', source: 'stations-relief', minzoom: 15, filter: ['!', ['has', 'point_count']], layout: { 'icon-image': ['get', 'icone'], 'icon-size': ['*', ['get', 'taille'], .85], 'icon-pitch-alignment': 'viewport', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'symbol-height-offset': ['get', 'hauteurRepere'], 'symbol-height-anchor': 'ground' }, paint: { 'icon-opacity': ['step', ['zoom'], 0, 15.000001, 1], 'icon-opacity-transition': { duration: 0 } } },
    { id: 'stations-eloignees', type: 'circle', source: 'stations-relief', maxzoom: 8, filter: ['!', ['has', 'point_count']], paint: { 'circle-color': ['get', 'couleur'], 'circle-radius': 5, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1 } },
    { id: 'groupes-relief', type: 'circle', source: 'stations-relief', maxzoom: 8, filter: ['has', 'point_count'], paint: { 'circle-color': '#142a3e', 'circle-radius': 16, 'circle-stroke-color': '#11f231', 'circle-stroke-width': 1.5 } },
    { id: 'nombres-relief', type: 'symbol', source: 'stations-relief', maxzoom: 8, filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Open Sans Semibold'], 'text-size': 12, 'text-allow-overlap': true }, paint: { 'text-color': '#ffffff' } },
  ],
});
export const cadrerZone = (carte, limites, options) => {
  carte.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
  carte.fitBounds(limites, options);
};
export const cadrerTunisie = (carte, duree = 0) => cadrerZone(carte, [[7.6, 30.3], [11.5, 37.35]], {
  padding: { top: 60, bottom: 190, left: 30, right: 60 }, duration: duree, pitch: 0, bearing: 0,
});
export const camera3d = { center: [10, 35.3], zoom: 6.35, pitch: 60, bearing: -24, padding: { top: 40, bottom: 170, left: 0, right: 0 } };

export const margesReseau = (carte) => carte.getContainer().clientWidth < 800
  ? { top: 70, bottom: 320, left: 24, right: 24 }
  : { top: 70, bottom: 40, left: 40, right: 420 };

export const cadrerReseau = (carte, delai = 0) => cadrerZone(carte, [[7.4, 30.2], [11.7, 37.4]], {
  padding: margesReseau(carte), pitch: 0, bearing: 0, duration: delai,
});

export const cameraReseau3d = (carte) => ({
  center: [9.9, 35.2], zoom: 6.6, pitch: 60, bearing: -24,
  padding: carte.getContainer().clientWidth < 800 ? { top: 40, bottom: 320, left: 0, right: 0 } : { top: 40, bottom: 40, left: 0, right: 380 },
});
