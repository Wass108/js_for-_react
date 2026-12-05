export const configurationMaquette = (borne) => ({
  bornes: borne.nombreBornes ?? 1,
  places: borne.nombrePoints ?? 2,
  courantContinu: borne.courant === 'DC' || borne.courant === 'AC/DC',
  auvent: borne.operateur === 'TotalEnergies',
  porsche: borne.operateur === 'Porsche Destination Charging',
});

export const hauteurMaquette = (borne) => borne.operateur === 'TotalEnergies' ? 5.3
  : borne.operateur === 'Porsche Destination Charging' ? 1.95
    : borne.courant === 'DC' || borne.courant === 'AC/DC' ? 2.15 : 1.65;
