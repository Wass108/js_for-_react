const CENTRE = { lat: 34, lng: 9.5 };
const ECHELLE = 10;

export const versScene = (latitude, longitude) => ({
  x: (longitude - CENTRE.lng) * ECHELLE * Math.cos(CENTRE.lat * Math.PI / 180),
  z: -(latitude - CENTRE.lat) * ECHELLE,
});
