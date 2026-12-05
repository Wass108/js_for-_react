export const estimerRecharge = (capacite, puissance) => {
  if (puissance === null) return 'Non communiqué';
  const minutes = Math.round(capacite * 0.6 / puissance * 60);
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`;
};
