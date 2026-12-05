export const contientPoint = ([x, y], anneau) => {
  let dedans = false;
  for (let i = 0, j = anneau.length - 1; i < anneau.length; j = i++) {
    const [xi, yi] = anneau[i];
    const [xj, yj] = anneau[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) dedans = !dedans;
  }
  return dedans;
};

export const distanceSegment = ([x, y], [ax, ay], [bx, by]) => {
  const longueur = (bx - ax) ** 2 + (by - ay) ** 2;
  const t = longueur ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / longueur)) : 0;
  return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
};

export const polygonesMetriques = (geometrie, borne) => {
  const polygones = geometrie.type === 'Polygon' ? [geometrie.coordinates] : geometrie.coordinates;
  return polygones.map((polygone) => polygone.map((anneau) => anneau.map(([longitude, latitude]) => [
    (longitude - borne.longitude) * 111319.49 * Math.cos(borne.latitude * Math.PI / 180),
    (latitude - borne.latitude) * 111319.49,
  ])));
};

export const distancePolygone = (point, polygone) => {
  if (contientPoint(point, polygone[0]) && !polygone.slice(1).some((anneau) => contientPoint(point, anneau))) return 0;
  return Math.min(...polygone.flatMap((anneau) => anneau.map((sommet, index) => distanceSegment(point, sommet, anneau[(index + 1) % anneau.length]))));
};
