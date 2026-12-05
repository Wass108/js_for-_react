export const distanceEntreBornes = (depart, arrivee) => {
  const radians = Math.PI / 180;
  const ecartLatitude = (arrivee.latitude - depart.latitude) * radians;
  const ecartLongitude = (arrivee.longitude - depart.longitude) * radians;
  const arc = Math.sin(ecartLatitude / 2) ** 2 +
    Math.cos(depart.latitude * radians) * Math.cos(arrivee.latitude * radians) *
    Math.sin(ecartLongitude / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
};

export const bornesProches = (bornes, depart) => bornes
  .filter((borne) => borne.id !== depart.id)
  .map((borne) => ({ ...borne, distance: distanceEntreBornes(depart, borne) }))
  .sort((premiere, seconde) => premiere.distance - seconde.distance)
  .slice(0, 3);
