import tunisieContour from '../data/tunisieContour.js';

export const anneauxTunisie = tunisieContour.map((contour) => [...contour, contour[0]]);
export const monde = [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]];
export const contourMonde = (globe = false) => globe
  ? [[-180, -90], [180, -90], [180, 90], [-180, 90], [-180, -90]] : monde;

export const masqueTunisie = (globe = false) => ({
  type: 'Feature', properties: {},
  geometry: { type: 'Polygon', coordinates: [contourMonde(globe), ...anneauxTunisie] },
});
