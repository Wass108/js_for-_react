import { choisirOrientation } from '../../utils/batiments';

const animation = (duree) => matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duree;

export const cadrerRelief = (carte, format) => {
  const mobile = carte.getContainer().clientWidth < 600;
  carte.flyTo({
    center: [9.7, 35.3], zoom: mobile ? 6.8 : 6.9, pitch: 60, bearing: -20, duration: animation(2500),
    padding: format === 'complete' ? { top: 70, bottom: mobile ? 280 : 70, left: 20, right: mobile ? 20 : 380 }
      : { top: 80, bottom: 240, left: 20, right: 20 },
  });
};

export const volerVersStation = (carte, borne) => carte.flyTo({
  center: [borne.longitude, borne.latitude], zoom: 18.5, pitch: 60,
  bearing: choisirOrientation(borne, carte.getSource('batiments') ? carte.querySourceFeatures('batiments', { sourceLayer: 'building' }) : []),
  duration: animation(1600), curve: 1.5,
});

export class VisiteRelief {
  constructor(carte, props, afficher) {
    this.carte = carte;
    this.props = props;
    this.afficher = afficher;
    this.active = false;
  }

  demarrer() {
    const choix = [
      (borne) => borne.ville === 'Tunis',
      (borne) => borne.nom.endsWith('Grombalia A1'),
      (borne) => borne.nom.endsWith('Borjine A1'),
      (borne) => borne.nom.endsWith('El Jem A1'),
      (borne) => borne.ville === 'Sfax',
      (borne) => borne.ville === 'Djerba' && borne.acces === 'public',
    ];
    this.etapes = choix.map((trouver) => this.props.current.bornes.find(trouver)).filter(Boolean);
    if (!this.etapes.length) return;
    this.active = true;
    this.position = 0;
    this.afficher();
    this.suivante();
  }

  suivante() {
    if (!this.active) return;
    if (this.position === this.etapes.length) { this.arreter(); return; }
    const borne = this.etapes[this.position];
    this.props.current.onSelection?.(borne);
    volerVersStation(this.carte, borne, this.position++);
    this.attente = setTimeout(() => this.suivante(), animation(1600) + 4000);
  }

  arreter() {
    clearTimeout(this.attente);
    this.active = false;
    this.afficher();
  }
}

