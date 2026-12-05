import { Marker } from 'maplibre-gl';
import { statutOuverture } from '../../utils/horaires';
import { libellesAcces } from '../../utils/acces';
import { svgAide, svgCadenas } from './cadenas';

export const creerReperes = (carte, bornes, maintenant, selectionner) => bornes.map((borne) => {
  const element = document.createElement('div');
  element.className = 'repere-libre';
  const bouton = document.createElement('button');
  bouton.type = 'button';
  const acces = borne.acces === 'public' ? '' : ' · ' + libellesAcces[borne.acces];
  const confirmation = borne.aConfirmer ? ' · À confirmer' : '';
  bouton.title = borne.nom + acces + confirmation;
  bouton.setAttribute('aria-label', borne.nom + acces + confirmation);
  if (borne.acces !== 'public') {
    const cadenas = document.createElement('span');
    cadenas.className = 'cadenas-repere';
    cadenas.innerHTML = borne.acces === 'nonCommunique' ? svgAide : svgCadenas;
    bouton.append(cadenas);
  }
  bouton.onclick = () => selectionner(borne);
  const etiquette = document.createElement('span');
  etiquette.className = 'etiquette-repere';
  etiquette.textContent = borne.ville + acces;
  element.append(bouton, etiquette);
  const marqueur = new Marker({ element }).setLngLat([borne.longitude, borne.latitude]).addTo(carte);
  return { borne, element, marqueur, statut: statutOuverture(borne, maintenant) };
});
export const peindreReperes = (reperes, idSelectionnee, vue) => reperes.forEach(({ borne, element, statut }) => {
  ['ouverte', 'fermee', 'inconnu'].forEach((valeur) => element.classList.toggle(valeur, statut === valeur));
  element.classList.toggle('rapide', borne.puissance >= 50);
  element.classList.toggle('selectionne', borne.id === idSelectionnee);
  element.classList.toggle('restreint', borne.acces !== 'public');
  element.hidden = vue === '3d';
});
