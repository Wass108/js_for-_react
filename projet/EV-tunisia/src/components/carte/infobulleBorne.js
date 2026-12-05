import { libellesAcces } from '../../utils/acces';
import { svgAide, svgAlerte, svgCadenas } from './cadenas';

export const contenuInfobulle = (borne) => {
  const contenu = document.createElement('div');
  const nom = document.createElement('strong');
  nom.textContent = borne.nom;
  contenu.append(nom);
  if (borne.acces !== 'public') {
    const badge = document.createElement('span');
    badge.className = 'badge-acces';
    badge.innerHTML = borne.acces === 'nonCommunique' ? svgAide : svgCadenas;
    badge.append(document.createTextNode(libellesAcces[borne.acces]));
    contenu.append(badge);
  }
  if (borne.aConfirmer) {
    const confirmation = document.createElement('span');
    confirmation.className = 'badge-confirmation';
    confirmation.title = 'Borne signalée par la communauté, non vérifiée';
    confirmation.innerHTML = svgAlerte;
    confirmation.append(document.createTextNode('À confirmer'));
    contenu.append(confirmation);
  }
  return contenu;
};
