import { statutOuverture } from './horaires.js';
import { distanceEntreBornes } from './distances.js';

export const normaliser = (texte) =>
  texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

export const rechercherBornes = (bornes, terme) =>
  bornes.filter((borne) =>
    normaliser(borne.nom).includes(normaliser(terme)) ||
    normaliser(borne.ville).includes(normaliser(terme)) ||
    normaliser(borne.gouvernorat).includes(normaliser(terme)) ||
    normaliser(borne.operateur).includes(normaliser(terme)),
  );

export const trierBornes = (bornes, tri, position) => {
  const stations = position ? bornes.map((borne) => ({ ...borne, distance: distanceEntreBornes(position, borne) })) : [...bornes];
  return stations.sort((premiere, seconde) => tri === 'distance' ? premiere.distance - seconde.distance
    : tri === 'puissance' ? (seconde.puissance ?? -1) - (premiere.puissance ?? -1)
      : tri === 'nord' ? seconde.latitude - premiere.latitude
      : premiere.nom.localeCompare(seconde.nom, 'fr'));
};

export const filtrerParOuverture = (bornes, statut, maintenant) =>
  bornes.filter((borne) => statut === 'toutes' || statutOuverture(borne, maintenant) === statut);

export const filtrerParPuissance = (bornes, puissanceMin) =>
  bornes.filter((borne) => puissanceMin === 0 || (borne.puissance !== null && borne.puissance >= puissanceMin));

export const filtrerParAcces = (bornes, acces) =>
  bornes.filter((borne) => acces === 'tous' || (acces === 'public' ? borne.acces === 'public' : borne.acces !== 'public'));

export const filtrerParVille = (bornes, ville) =>
  ville === 'toutes' ? bornes : bornes.filter((borne) => borne.ville === ville);

export const filtrerParOperateur = (bornes, operateur) =>
  operateur === 'tous' ? bornes : bornes.filter((borne) => borne.operateur === operateur);

export const operateursUniques = (bornes) =>
  bornes.map((borne) => borne.operateur).filter((operateur, position, operateurs) =>
    operateurs.indexOf(operateur) === position,
  ).sort((premier, second) => premier.localeCompare(second, 'fr'));

export const villesUniques = (bornes) =>
  bornes.map((borne) => borne.ville).filter((ville, position, villes) =>
    villes.indexOf(ville) === position,
  ).sort((premiere, seconde) => premiere.localeCompare(seconde, 'fr'));

export const appliquerFiltres = (bornes, { terme, statut, puissanceMin, ville, acces = 'tous', operateur = 'tous' }, maintenant) =>
  filtrerParOperateur(filtrerParVille(
    filtrerParAcces(filtrerParPuissance(filtrerParOuverture(rechercherBornes(bornes, terme), statut, maintenant), puissanceMin), acces),
    ville,
  ), operateur);

