import { styleRelief } from '../../utils/carteLibre';
import { pointsStations, anneauSelection, tailleMarqueur } from '../../utils/faisceaux';
import { heureTunis } from '../../utils/horaires';
import { cadrerRelief, volerVersStation, VisiteRelief } from './cameraRelief';
import { ajouterIconesStations } from './iconesStations';
import { sourcesRelief } from '../../utils/sourcesRelief';
import { choisirOrientation, filtresBatiments, couleurBatiments } from '../../utils/batiments';
import { masqueTunisie, contourMonde } from '../../utils/masqueTunisie';

const fondInitial = ['base', 'reference', 'terres', 'masque', 'contour'];

export class ReliefLibre {
  constructor(carte, props, format, afficher) {
    this.carte = carte;
    this.props = props;
    this.format = format;
    this.afficher = afficher;
    this.mobile = matchMedia('(max-width: 600px)').matches;
    this.mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');
    const heure = heureTunis(new Date()).minutes / 60;
    this.nuit = heure < 6 || heure >= 18;
    this.exageration = this.mobile ? 2 : 2.5;
    this.active = false;
    this.repli = false;
    this.cle = import.meta.env.VITE_MAPTILER_KEY?.trim() ?? '';
    this.maptiler = Boolean(this.cle);
    this.visite = new VisiteRelief(carte, props, () => this.actualiserEtat());
    this.erreurs = [];
    this.erreur = (evenement) => {
      const adresse = evenement.error?.url ?? evenement.error?.message ?? '';
      if (!this.active || this.repli || (!this.maptiler && adresse.includes('api.maptiler.com'))) return;
      if (!['relief', 'relief-ombrage', 'satellite'].includes(evenement.sourceId)) return;
      const statut = evenement.error?.status;
      if (statut === 404 || statut === 204) return;
      const instant = performance.now();
      this.erreurs = this.erreurs.filter((moment) => instant - moment < 15000).concat(instant);
      if (statut !== 401 && statut !== 403 && this.erreurs.length < 8) return;
      this.erreurs = [];
      if (this.maptiler) this.sourcesLibres();
      else this.basculerRepli();
    };
    this.chargement = () => {
      if (!this.active || this.repli || !this.carte.getSource('relief') || !this.carte.getSource('satellite')) return;
      if (this.carte.isSourceLoaded('relief') && this.carte.isSourceLoaded('satellite')) this.charge = false;
      this.actualiserModeles();
      this.actualiserSelection();
      this.ajusterOrientation();
      this.actualiserEtat();
    };
    this.deplacement = (evenement) => {
      if (evenement.originalEvent) this.visite.arreter();
    };
    this.rotation = () => {
      if (performance.now() - (this.dernierEtat ?? 0) > 100) {
        this.dernierEtat = performance.now();
        this.actualiserEtat();
      }
    };
    this.projection = () => {
      if (!this.active || this.repli || !this.carte.getSource('relief')) return;
      const globe = !this.mobile && this.carte.getZoom() < 5;
      if (globe !== this.globe) {
        this.globe = globe;
        this.carte.setProjection({ type: globe ? 'globe' : 'mercator' });
        this.carte.getSource('masque-relief').setData(masqueTunisie(globe));
        this.carte.getSource('ambiance-nuit').setData({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [contourMonde(globe)] } });
        this.carte.setTerrain(globe ? null : { source: 'relief', exaggeration: this.exageration });
        this.carte.setPaintProperty('fond', 'background-color', globe || this.nuit ? '#030b20' : '#4f5444');
      }
      this.actualiserModeles();
    };
    this.visibilite = () => document.hidden ? this.arreterPulsation() : this.pulser();
  }

  actualiserEtat() {
    this.afficher({ charge: this.charge, repli: this.repli, nuit: this.nuit, relief: this.exageration,
      visite: this.visite.active, bearing: this.carte.getBearing(), modelesIndisponibles: this.modelesIndisponibles, sourcesLibres: Boolean(this.cle) && !this.maptiler });
  }

  async activer() {
    this.active = true;
    const activation = this.activation = (this.activation ?? 0) + 1;
    this.carte.setMaxPitch(85);
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    if (this.ratioInitial === undefined && this.carte.getPixelRatio() > ratio) {
      this.ratioInitial = this.carte.getPixelRatio();
      this.carte.setPixelRatio(ratio);
    }
    this.carte.on('error', this.erreur);
    this.carte.on('movestart', this.deplacement);
    this.carte.on('rotate', this.rotation);
    if (this.repli) { this.basculerRepli(); cadrerRelief(this.carte, this.format); return; }
    this.charge = true;
    this.actualiserEtat();
    await ajouterIconesStations(this.carte);
    if (!this.active || activation !== this.activation) return;
    const style = styleRelief(this.props.current.bornes, this.maptiler ? this.cle : '');
    if (!this.carte.getSource('relief')) {
      this.carte.setGlyphs(style.glyphs);
      Object.entries(style.sources).forEach(([id, source]) => this.carte.addSource(id, source));
      style.layers.forEach((couche) => this.carte.addLayer(couche));
    }
    this.couches = style.layers.map((couche) => couche.id);
    fondInitial.forEach((id) => this.carte.setLayoutProperty(id, 'visibility', 'none'));
    this.couches.forEach((id) => this.carte.setLayoutProperty(id, 'visibility', id === 'voile-nuit' && !this.nuit ? 'none' : 'visible'));
    this.carte.on('sourcedata', this.chargement);
    this.carte.on('idle', this.chargement);
    this.carte.on('zoomend', this.projection);
    this.carte.on('moveend', this.chargement);
    document.addEventListener('visibilitychange', this.visibilite);
    this.mouvementReduit.addEventListener('change', this.visibilite);
    this.globe = undefined;
    this.projection();
    this.setMode(this.nuit);
    this.setBornes();
    this.actualiserEtat();
    cadrerRelief(this.carte, this.format);
    this.pulser();
  }

  setBornes() {
    this.carte.getSource('stations-relief')?.setData(pointsStations(this.props.current.bornes));
    this.actualiserSelection();
    if (this.active) this.actualiserModeles();
  }

  actualiserModeles() {
    const zoom = this.carte.getZoom();
    if (!this.active || this.repli || this.globe || zoom < 14) this.retirerModeles();
    if (!this.active || this.repli || this.globe || zoom <= 13 || this.modelesIndisponibles) return;
    if (!this.Stations3D && !this.importModeles) {
      this.importModeles = import('./stations3d').then(({ Stations3D }) => {
        this.Stations3D = Stations3D;
        this.actualiserModeles();
      }).catch(() => {
        this.modelesIndisponibles = true;
        if (this.active) this.actualiserEtat();
      });
    }
    if (zoom >= 14 && this.Stations3D && !this.modeles && this.carte.getTerrain() && this.carte.isSourceLoaded('relief')) {
      this.modeles = new this.Stations3D(this.carte, this.props, this.nuit, this.mobile);
      this.carte.addLayer(this.modeles.couche, 'marqueurs-relief');
    }
    this.modeles?.actualiser();
  }

  retirerModeles() {
    if (this.modeles) { this.carte.removeLayer('stations-modeles'); this.modeles = null; }
  }

  sourcesLibres() {
    this.maptiler = false;
    this.charge = true;
    this.retirerModeles();
    this.carte.setTerrain(null);
    ['satellite', 'ombrage'].forEach((id) => this.carte.removeLayer(id));
    ['relief', 'relief-ombrage', 'satellite'].forEach((id) => this.carte.removeSource(id));
    Object.entries(sourcesRelief()).forEach(([id, source]) => this.carte.addSource(id, source));
    styleRelief([]).layers.filter((couche) => ['satellite', 'ombrage'].includes(couche.id)).forEach((couche) => this.carte.addLayer(couche, 'voisins-relief'));
    if (!this.globe) this.carte.setTerrain({ source: 'relief', exaggeration: this.exageration });
    this.setMode(this.nuit);
  }

  setMode(nuit) {
    this.nuit = nuit;
    if (!this.repli && this.carte.getLayer('satellite')) {
      this.carte.setPaintProperty('fond', 'background-color', nuit || this.globe ? '#030b20' : '#4f5444');
      ['satellite-fond', 'satellite'].forEach((id) => this.carte.setPaintProperty(id, 'raster-brightness-max', nuit ? .35 : 1));
      this.carte.setPaintProperty('ombrage', 'hillshade-shadow-color', nuit ? '#02091c' : '#172640');
      ['batiments-relief', 'batiments-proches'].forEach((id) => this.carte.setPaintProperty(id, 'fill-extrusion-color', couleurBatiments(nuit)));
      this.carte.setSky({
        'sky-color': nuit ? '#030b20' : '#80bce9', 'horizon-color': nuit ? '#142c4f' : '#d5e8ef',
        'fog-color': nuit ? '#0d1c38' : '#d1e1de', 'sky-horizon-blend': .5,
        'horizon-fog-blend': .6, 'fog-ground-blend': .3,
        'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 5, .6, 10, .1],
      });
      this.carte.setLight({ anchor: 'map', color: nuit ? '#b7c9f4' : '#ffffff', intensity: nuit ? .65 : .45, position: [1.15, 210, 35] });
      this.carte.setLayoutProperty('voile-nuit', 'visibility', nuit ? 'visible' : 'none');
    }
    this.modeles?.setMode(nuit);
    this.actualiserEtat();
  }

  setRelief(valeur) {
    this.exageration = valeur;
    if (!this.repli && !this.globe) this.carte.setTerrain({ source: 'relief', exaggeration: valeur });
    this.modeles?.actualiser();
    this.actualiserAltitude();
    this.actualiserEtat();
  }

  actualiserAltitude() {
    const borne = this.props.current.bornes.find((station) => station.id === this.props.current.idSelectionnee);
    const disponible = this.active && !this.repli && !this.globe && !this.charge && this.carte.getSource('relief') && this.carte.isSourceLoaded('relief') && borne
      && this.carte.getBounds().contains([borne.longitude, borne.latitude]);
    const altitude = disponible ? this.carte.queryTerrainElevation([borne.longitude, borne.latitude]) : null;
    const valeur = altitude === null ? null : Math.round(altitude / this.exageration);
    this.props.current.onAltitude?.(valeur);
  }

  actualiserSelection() {
    this.actualiserAltitude();
    if (!this.carte.getLayer('batiments-proches')) return;
    const bornes = this.props.current.bornes;
    const borne = bornes.find((station) => station.id === this.props.current.idSelectionnee);
    const id = borne?.id ?? null;
    const cle = id + '|' + bornes.map((station) => station.id).join(',');
    if (cle === this.filtreSelection) return;
    this.filtreSelection = cle;
    const filtres = filtresBatiments(borne, bornes);
    this.carte.setFilter('batiments-relief', filtres.normaux);
    this.carte.setFilter('batiments-proches', filtres.proches);
    this.carte.getSource('selection-relief').setData(anneauSelection(borne));
    this.carte.setLayoutProperty('marqueurs-relief', 'icon-size', tailleMarqueur(id));
    this.carte.setLayoutProperty('marqueurs-flottants', 'icon-size', tailleMarqueur(id, true));
    this.modeles?.actualiser();
    if (id !== this.idPulsation) {
      this.idPulsation = id;
      if (this.active) this.pulser();
    }
  }

  ajusterOrientation() {
    if (this.carte.isMoving() || this.carte.getZoom() < 18 || this.repli || !this.carte.isSourceLoaded('batiments')) return;
    const borne = this.props.current.bornes.find((borne) => borne.id === this.props.current.idSelectionnee);
    if (!borne || this.orientationStation === borne.id) return;
    const centre = this.carte.getCenter();
    if (Math.abs(centre.lng - borne.longitude) > .0001 || Math.abs(centre.lat - borne.latitude) > .0001) return;
    const batiments = this.carte.querySourceFeatures('batiments', { sourceLayer: 'building' });
    if (!batiments.length) return;
    this.orientationStation = borne.id;
    const bearing = choisirOrientation(borne, batiments);
    if (bearing !== this.carte.getBearing()) this.carte.easeTo({ bearing, duration: this.mouvementReduit.matches ? 0 : 500 });
  }

  flyTo(borne) { this.visite.arreter(); this.orientationStation = null; volerVersStation(this.carte, borne); }
  vueEnsemble() { this.visite.arreter(); cadrerRelief(this.carte, this.format); }

  pulser() {
    this.arreterPulsation();
    if (!this.active || this.repli || !this.carte.getLayer('selection-anneau')) return;
    if (this.mouvementReduit.matches || document.hidden) { this.figerPulsation(); return; }
    const debut = performance.now();
    const animer = (temps) => {
      if (temps - debut > 3000) { this.animation = null; this.figerPulsation(); return; }
      if (temps - (this.dernierePulsation ?? 0) > 30) {
        const pulsation = (Math.sin(temps / 650) + 1) / 2;
        if (!this.mobile) this.carte.setPaintProperty('pieds-relief', 'circle-radius', 6 + pulsation * 1.5);
        this.carte.setPaintProperty('selection-anneau', 'line-opacity', .5 + pulsation * .45);
        this.carte.setPaintProperty('selection-halo', 'line-opacity', .2 + pulsation * .4);
        this.dernierePulsation = temps;
      }
      if (temps - (this.dernierAnneau ?? 0) > 100) {
        const borne = this.props.current.bornes.find((station) => station.id === this.props.current.idSelectionnee);
        this.carte.getSource('selection-relief').setData(anneauSelection(borne, 20 + Math.sin(temps / 650) * .5));
        this.dernierAnneau = temps;
      }
      this.animation = requestAnimationFrame(animer);
    };
    this.animation = requestAnimationFrame(animer);
  }

  figerPulsation() {
    this.carte.setPaintProperty('pieds-relief', 'circle-radius', 6);
    this.carte.setPaintProperty('selection-anneau', 'line-opacity', .85);
    this.carte.setPaintProperty('selection-halo', 'line-opacity', .45);
    const borne = this.props.current.bornes.find((station) => station.id === this.props.current.idSelectionnee);
    this.carte.getSource('selection-relief').setData(anneauSelection(borne));
  }

  arreterPulsation() { cancelAnimationFrame(this.animation); this.animation = null; }

  basculerRepli() {
    this.repli = true;
    this.charge = false;
    this.retirerModeles();
    this.arreterPulsation();
    this.carte.setTerrain(null);
    this.carte.setSky(undefined);
    this.carte.setProjection({ type: 'mercator' });
    this.carte.setPaintProperty('fond', 'background-color', '#061633');
    this.couches?.forEach((id) => this.carte.setLayoutProperty(id, 'visibility', 'none'));
    fondInitial.concat(['pieds-relief', 'marqueurs-relief', 'marqueurs-flottants', 'selection-anneau', 'selection-halo', 'stations-eloignees', 'groupes-relief', 'nombres-relief']).forEach((id) => this.carte.setLayoutProperty(id, 'visibility', 'visible'));
    this.carte.setPaintProperty('contour', 'line-opacity', ['interpolate', ['linear'], ['zoom'], 9, .55, 10.5, 0]);
    this.carte.setPaintProperty('masque', 'fill-opacity', ['interpolate', ['linear'], ['zoom'], 9, .82, 10.5, 0]);
    this.carte.setPaintProperty('terres', 'fill-opacity', ['interpolate', ['linear'], ['zoom'], 9, .55, 10.5, 0]);
    this.props.current.onAltitude?.(null);
    this.actualiserEtat();
  }

  desactiver() {
    this.active = false;
    this.retirerModeles();
    this.visite.arreter();
    this.arreterPulsation();
    if (this.ratioInitial !== undefined) {
      this.carte.setPixelRatio(this.ratioInitial);
      this.ratioInitial = undefined;
    }
    this.carte.off('error', this.erreur);
    this.carte.off('movestart', this.deplacement);
    this.carte.off('rotate', this.rotation);
    this.carte.off('sourcedata', this.chargement);
    this.carte.off('idle', this.chargement);
    this.carte.off('zoomend', this.projection);
    this.carte.off('moveend', this.chargement);
    document.removeEventListener('visibilitychange', this.visibilite);
    this.mouvementReduit.removeEventListener('change', this.visibilite);
    this.carte.setTerrain(null);
    this.carte.setSky(undefined);
    this.carte.setProjection({ type: 'mercator' });
    this.carte.setPaintProperty('fond', 'background-color', '#061633');
    this.carte.setLight({ anchor: 'viewport', color: '#ffffff', intensity: .5, position: [1.15, 210, 30] });
    this.carte.setMaxPitch(70);
    this.couches?.forEach((id) => this.carte.setLayoutProperty(id, 'visibility', 'none'));
    fondInitial.forEach((id) => this.carte.setLayoutProperty(id, 'visibility', 'visible'));
    if (this.repli) {
      this.carte.setPaintProperty('contour', 'line-opacity', .55);
      this.carte.setPaintProperty('masque', 'fill-opacity', .82);
      this.carte.setPaintProperty('terres', 'fill-opacity', .55);
    }
    this.props.current.onAltitude?.(null);
  }

  dispose() { this.desactiver(); }
}
