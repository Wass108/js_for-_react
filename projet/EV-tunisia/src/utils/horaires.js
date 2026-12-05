const formatTunis = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Africa/Tunis', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const jours = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const enMinutes = (heure) => {
  const [heures, minutes] = heure.split(':').map(Number);
  return heures * 60 + minutes;
};

export const heureTunis = (date) => {
  const parties = Object.fromEntries(formatTunis.formatToParts(date).map(({ type, value }) => [type, value]));
  return { jour: jours.indexOf(parties.weekday), minutes: Number(parties.hour) * 60 + Number(parties.minute) };
};

const plagesSemaine = (horaires) => horaires.plages.flatMap(({ jours, ouverture, fermeture }) => {
  const debut = enMinutes(ouverture);
  const fin = enMinutes(fermeture) + (enMinutes(fermeture) < debut ? 1440 : 0);
  return jours.map((jour) => ({ debut: jour * 1440 + debut, fin: jour * 1440 + fin }));
});
const estOuverte = (plages, instant) => plages.some(({ debut, fin }) =>
  [instant, instant + 10080, instant - 10080].some((minute) => minute >= debut && minute < fin),
);

export const statutOuverture = (borne, date) => {
  if (!borne.horaires) return 'inconnu';
  if (borne.horaires.type === '24/7') return 'ouverte';
  const { jour, minutes } = heureTunis(date);
  return estOuverte(plagesSemaine(borne.horaires), jour * 1440 + minutes) ? 'ouverte' : 'fermee';
};

export const prochainChangement = (borne, date) => {
  if (!borne.horaires || borne.horaires.type === '24/7') return null;
  const { jour, minutes } = heureTunis(date);
  const instant = jour * 1440 + minutes;
  const plages = plagesSemaine(borne.horaires);
  const prochain = plages.flatMap(({ debut, fin }) => [debut - 10080, fin - 10080, debut, fin, debut + 10080, fin + 10080])
    .filter((minute) => minute > instant)
    .sort((premiere, seconde) => premiere - seconde)
    .find((minute) => estOuverte(plages, minute - 1) !== estOuverte(plages, minute));
  if (prochain === undefined) return null;
  const heure = `${String(Math.floor(prochain % 1440 / 60)).padStart(2, '0')}:${String(prochain % 60).padStart(2, '0')}`;
  return `${statutOuverture(borne, date) === 'ouverte' ? 'Ferme' : 'Ouvre'} à ${heure}`;
};

export const formaterHoraires = (horaires) => {
  if (!horaires) return 'Non communiqué';
  if (horaires.type === '24/7') return '24h/24, tous les jours';
  const nomsJours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  return horaires.plages.map((plage) => `${plage.jours.map((jour) => nomsJours[jour]).join(', ')} : ${plage.ouverture}–${plage.fermeture}`).join(' ; ');
};
