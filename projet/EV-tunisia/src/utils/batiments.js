import { polygonesMetriques, distancePolygone } from './geometrieCarte.js';

const conditionsBatiments = [['has', 'render_height'], ['has', 'render_min_height'], ['!=', ['get', 'hide_3d'], true]];

export const couleurBatiments = (nuit = false) => ['interpolate', ['linear'], ['get', 'render_height'],
  0, nuit ? '#192330' : '#e4dac9', 12, nuit ? '#17212d' : '#d9d0c3', 35, nuit ? '#141d28' : '#c6bfb4', 80, nuit ? '#111923' : '#b3aea5',
];

export const rayonMaquette = 30;

export const filtresBatiments = (borne, bornes = []) => {
  const libres = bornes.length
    ? [['>=', ['distance', { type: 'MultiPoint', coordinates: bornes.map((station) => [station.longitude, station.latitude]) }], rayonMaquette]]
    : [];
  const proche = borne ? ['<', ['distance', { type: 'Point', coordinates: [borne.longitude, borne.latitude] }], 50] : false;
  return { normaux: ['all', ...conditionsBatiments, ...libres, ['!', proche]], proches: ['all', ...conditionsBatiments, ...libres, proche] };
};

export const couchesBatiments = (bornes = []) => {
  const filtres = filtresBatiments(null, bornes);
  const couche = {
    id: 'batiments-relief', type: 'fill-extrusion', source: 'batiments', 'source-layer': 'building', minzoom: 14,
    filter: filtres.normaux,
    paint: { 'fill-extrusion-color': couleurBatiments(), 'fill-extrusion-height': ['get', 'render_height'], 'fill-extrusion-base': ['get', 'render_min_height'], 'fill-extrusion-opacity': ['interpolate', ['linear'], ['zoom'], 14, 0, 15.5, .8], 'fill-extrusion-vertical-gradient': true },
  };
  return [couche, { ...couche, id: 'batiments-proches', filter: filtres.proches, paint: { ...couche.paint, 'fill-extrusion-opacity': .25 } }];
};

export const choisirOrientation = (borne, batiments) => {
  const obstacles = batiments.filter((batiment) => batiment.properties.hide_3d !== true && batiment.properties.render_height > 0)
    .flatMap((batiment) => polygonesMetriques(batiment.geometry, borne).map((polygone) => ({
      contour: polygone[0], hauteur: batiment.properties.render_height, distance: distancePolygone([0, 0], polygone),
    })));
  const directions = [160, 130, 190, 100, 220, 70, 250, 40, 280, 10, 310, 340];
  const angles = directions.map((bearing) => {
    const radians = bearing * Math.PI / 180;
    const versCamera = [-Math.sin(radians), -Math.cos(radians)];
    const score = obstacles.reduce((total, obstacle) => {
      const leLong = obstacle.contour.map(([x, y]) => x * versCamera[0] + y * versCamera[1]);
      const deCote = obstacle.contour.map(([x, y]) => x * versCamera[1] - y * versCamera[0]);
      const distance = Math.max(0, Math.min(...leLong));
      const devant = Math.max(...leLong) > 0 && distance < 300 && Math.min(...deCote) < 8 && Math.max(...deCote) > -8;
      const masque = Math.max(0, obstacle.hauteur - distance / Math.tan(Math.PI / 3));
      return total + (devant ? masque * (obstacle.distance < 50 ? .25 : 1) : 0);
    }, 0);
    return { bearing, score };
  });
  return angles.reduce((meilleur, angle) => angle.score < meilleur.score ? angle : meilleur).bearing;
};
