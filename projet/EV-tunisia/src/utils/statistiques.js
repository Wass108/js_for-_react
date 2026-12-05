import { statutOuverture } from './horaires.js';

export const nombreTotalBornes = (bornes) => bornes.reduce((total) => total + 1, 0);
export const nombreBornesOuvertes = (bornes, maintenant) =>
  bornes.reduce((total, borne) => total + (statutOuverture(borne, maintenant) === 'ouverte' ? 1 : 0), 0);
export const nombreBornes24h = (bornes) =>
  bornes.reduce((total, borne) => total + (borne.horaires?.type === '24/7' ? 1 : 0), 0);
export const nombreHorairesInconnus = (bornes) =>
  bornes.reduce((total, borne) => total + (borne.horaires === null ? 1 : 0), 0);
export const repartitionOuverture = (bornes, maintenant) => bornes.reduce((statuts, borne) => {
  const statut = statutOuverture(borne, maintenant);
  return { ...statuts, [statut]: statuts[statut] + 1 };
}, { ouverte: 0, fermee: 0, inconnu: 0 });
export const puissanceTotale = (bornes) =>
  bornes.filter((borne) => borne.puissance !== null).reduce((total, borne) => total + borne.puissance, 0);
export const puissanceMoyenne = (bornes) => {
  const connues = bornes.filter((borne) => borne.puissance !== null);
  return connues.length ? puissanceTotale(connues) / connues.length : 0;
};
export const borneLaPlusPuissante = (bornes) =>
  bornes.filter((borne) => borne.puissance !== null).reduce((maximum, borne) =>
    maximum === null || borne.puissance > maximum.puissance ? borne : maximum, null);
export const totalBornesPhysiques = (bornes) =>
  bornes.reduce((total, borne) => total + borne.nombreBornes, 0);
export const totalPointsDeCharge = (bornes) =>
  bornes.filter((borne) => borne.nombrePoints !== null).reduce((total, borne) => total + borne.nombrePoints, 0);
export const nombreBornesRapides = (bornes) =>
  bornes.reduce((total, borne) => total + (borne.puissance >= 50 ? 1 : 0), 0);
export const bornesParGouvernorat = (bornes) => bornes.reduce((groupes, borne) => ({
  ...groupes, [borne.gouvernorat]: (groupes[borne.gouvernorat] ?? 0) + 1,
}), {});
export const puissanceParGouvernorat = (bornes) => bornes.filter((borne) => borne.puissance !== null).reduce((groupes, borne) => ({
  ...groupes, [borne.gouvernorat]: (groupes[borne.gouvernorat] ?? 0) + borne.puissance,
}), {});
export const repartitionParCourant = (bornes) => bornes.reduce((groupes, borne) => ({
  ...groupes, [borne.courant ?? 'Non communiqué']: (groupes[borne.courant ?? 'Non communiqué'] ?? 0) + 1,
}), {});
export const bornesParOperateur = (bornes) => bornes.reduce((groupes, borne) => ({
  ...groupes, [borne.operateur]: (groupes[borne.operateur] ?? 0) + 1,
}), {});
export const repartitionParAcces = (bornes) => bornes.reduce((groupes, borne) => ({
  ...groupes, [borne.acces]: (groupes[borne.acces] ?? 0) + 1,
}), {});
export const centresParGouvernorat = (bornes) => {
  const puissances = puissanceParGouvernorat(bornes);
  const groupes = bornes.reduce((gouvernorats, borne) => {
    const cumul = gouvernorats[borne.gouvernorat] ?? { latitude: 0, longitude: 0, nombre: 0 };
    return { ...gouvernorats, [borne.gouvernorat]: {
      latitude: cumul.latitude + borne.latitude,
      longitude: cumul.longitude + borne.longitude,
      nombre: cumul.nombre + 1,
    } };
  }, {});
  return Object.entries(groupes).map(([nom, cumul]) => ({
    nom, latitude: cumul.latitude / cumul.nombre, longitude: cumul.longitude / cumul.nombre,
    puissance: puissances[nom] ?? 0, nombre: cumul.nombre,
  }));
};
export const calculerStatistiques = (bornes, maintenant) => {
  const acces = repartitionParAcces(bornes);
  return {
    total: nombreTotalBornes(bornes),
    ouvertes: nombreBornesOuvertes(bornes, maintenant),
    permanentes: nombreBornes24h(bornes),
    inconnues: nombreHorairesInconnus(bornes),
    statuts: repartitionOuverture(bornes, maintenant),
    puissance: puissanceTotale(bornes),
    moyenne: puissanceMoyenne(bornes),
    record: borneLaPlusPuissante(bornes),
    physiques: totalBornesPhysiques(bornes),
    points: totalPointsDeCharge(bornes),
    rapides: nombreBornesRapides(bornes),
    gouvernorats: bornesParGouvernorat(bornes),
    puissances: puissanceParGouvernorat(bornes),
    courants: repartitionParCourant(bornes),
    operateurs: bornesParOperateur(bornes),
    acces,
    publiques: acces.public ?? 0,
    nonPubliques: bornes.length - (acces.public ?? 0),
  };
};
