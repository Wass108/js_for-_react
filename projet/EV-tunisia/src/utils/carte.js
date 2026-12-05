import tunisieContour from '../data/tunisieContour.js';
import { versScene } from './projection.js';

export const contoursProjetes = tunisieContour.map((contour) =>
  contour.map(([longitude, latitude]) => versScene(latitude, longitude)),
);
export const cadreTunisie = contoursProjetes.flat().reduce((cadre, { x, z }) => ({
  gauche: Math.min(cadre.gauche, x), droite: Math.max(cadre.droite, x),
  haut: Math.min(cadre.haut, z), bas: Math.max(cadre.bas, z),
}), { gauche: Infinity, droite: -Infinity, haut: Infinity, bas: -Infinity });
export const cheminsTunisie = contoursProjetes.map((contour) =>
  `M${contour.map(({ x, z }) => `${x},${z}`).join(' L')} Z`,
);
export const vueSvg = `${cadreTunisie.gauche - 7} ${cadreTunisie.haut - 4} ${cadreTunisie.droite - cadreTunisie.gauche + 14} ${cadreTunisie.bas - cadreTunisie.haut + 8}`;
