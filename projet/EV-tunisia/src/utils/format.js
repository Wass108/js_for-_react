export const formaterPuissance = (puissance) =>
  puissance === null ? '— kW' : `${puissance.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} kW`;

export const formaterNombre = (nombre) => nombre.toLocaleString('fr-FR', { maximumFractionDigits: 1 });

export const formaterDuree = (duree) => duree.startsWith('0 h ') ? duree.slice(4) : duree.replace(' min', '');
