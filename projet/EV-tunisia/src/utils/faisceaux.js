import { hauteurMaquette } from './maquettes.js';

export const couleurFaisceau = (borne) => borne.aConfirmer ? '#f6b94b'
  : borne.acces === 'public' ? '#11f231' : '#9bb4cd';

export const pointsStations = (bornes) => ({
  type: 'FeatureCollection',
  features: bornes.map((borne) => ({
    type: 'Feature', properties: { id: borne.id, couleur: couleurFaisceau(borne), hauteurRepere: hauteurMaquette(borne) + 25, icone: borne.aConfirmer ? 'station-ambre' : borne.acces === 'public' ? 'station-verte' : 'station-grise', taille: borne.puissance === null || borne.puissance <= 22 ? .8 : borne.puissance <= 60 ? 1 : 1.2 },
    geometry: { type: 'Point', coordinates: [borne.longitude, borne.latitude] },
  })),
});

export const anneauSelection = (borne, rayon = 20) => ({
  type: 'FeatureCollection',
  features: borne ? [{ type: 'Feature', properties: { couleur: couleurFaisceau(borne) }, geometry: { type: 'LineString', coordinates: Array.from({ length: 97 }, (_, index) => {
    const angle = index / 96 * Math.PI * 2;
    return [borne.longitude + rayon * Math.cos(angle) / (111319.49 * Math.cos(borne.latitude * Math.PI / 180)), borne.latitude + rayon * Math.sin(angle) / 111319.49];
  }) } }] : [],
});

export const tailleMarqueur = (id, flottant = false) => ['*', ['get', 'taille'], ['case', ['==', ['get', 'id'], id ?? -1], 1.4, 1], flottant ? .85 : 1];

