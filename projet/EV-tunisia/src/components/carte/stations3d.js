import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { creerRessourcesStation, creerMaquetteStation, retirerMaquetteStation, libererRessourcesStation } from './maquetteStation';

export class Stations3D {
  constructor(carte, props, nuit, mobile) {
    this.carte = carte;
    this.props = props;
    this.nuit = nuit;
    this.mobile = mobile;
    this.maquettes = new Map();
    this.couche = {
      id: 'stations-modeles', type: 'custom', renderingMode: '3d',
      onAdd: (plan, gl) => this.initialiser(gl),
      render: (gl, options) => this.rendre(options),
      onRemove: () => this.dispose(),
    };
    this.cliquer = (evenement) => {
      if (!this.origine || this.maquettes.size === 0) return;
      const cadre = carte.getCanvas();
      const x = evenement.point.x / cadre.clientWidth * 2 - 1;
      const y = 1 - evenement.point.y / cadre.clientHeight * 2;
      const inverse = this.camera.projectionMatrix.clone().invert();
      const proche = new THREE.Vector3(x, y, -1).applyMatrix4(inverse);
      const loin = new THREE.Vector3(x, y, 1).applyMatrix4(inverse);
      this.rayon.set(proche, loin.sub(proche).normalize());
      const impact = this.rayon.intersectObjects([...this.maquettes.values()], true)[0];
      if (!impact) return;
      let objet = impact.object;
      while (objet && !objet.userData.stationId) objet = objet.parent;
      const borne = this.props.current.bornes.find((borne) => borne.id === objet?.userData.stationId);
      if (!borne) return;
      evenement.stationTouchee = true;
      this.props.current.onSelection?.(borne);
      this.props.current.onVol?.(borne);
    };
  }

  initialiser(gl) {
    this.camera = new THREE.Camera();
    this.scene = new THREE.Scene();
    this.scene.rotateX(Math.PI / 2);
    this.scene.scale.z = -1;
    this.rayon = new THREE.Raycaster();
    this.ressources = creerRessourcesStation();
    this.hemisphere = new THREE.HemisphereLight('#d9edff', '#64594b', 1.8);
    this.soleil = new THREE.DirectionalLight('#ffffff', 2.2);
    const direction = new THREE.Spherical(50, THREE.MathUtils.degToRad(35), THREE.MathUtils.degToRad(210));
    this.soleil.position.setFromSpherical(direction);
    this.soleil.castShadow = !this.mobile;
    this.soleil.shadow.mapSize.set(1024, 1024);
    Object.assign(this.soleil.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: .1, far: 100 });
    this.soleil.shadow.bias = -.0005;
    this.soleil.shadow.normalBias = .02;
    this.scene.add(this.hemisphere, this.soleil, this.soleil.target);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.carte.getCanvas(), context: gl, antialias: true });
    this.renderer.autoClear = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = !this.mobile;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.carte.on('click', this.cliquer);
    this.setMode(this.nuit);
    this.actualiser();
  }

  actualiser() {
    if (!this.scene) return;
    const disponible = this.carte.getZoom() >= 14 && this.carte.getTerrain() && this.carte.isSourceLoaded('relief');
    const bornes = disponible ? this.props.current.bornes.filter((borne) => this.carte.getBounds().contains([borne.longitude, borne.latitude])) : [];
    let changement = false;
    for (const [id, maquette] of this.maquettes) {
      if (!bornes.some((borne) => borne.id === id)) { retirerMaquetteStation(maquette); this.maquettes.delete(id); changement = true; }
    }
    if (!bornes.length) { this.origine = null; return; }
    const reference = bornes.find((borne) => borne.id === this.props.current.idSelectionnee) ?? bornes[0];
    const altitude = this.carte.queryTerrainElevation([reference.longitude, reference.latitude]);
    if (altitude === null) return;
    const origine = MercatorCoordinate.fromLngLat([reference.longitude, reference.latitude], altitude);
    if (!this.origine || this.origine.x !== origine.x || this.origine.y !== origine.y || this.origine.z !== origine.z) changement = true;
    this.origine = origine;
    const echelle = this.origine.meterInMercatorCoordinateUnits();
    bornes.forEach((borne) => {
      const hauteur = this.carte.queryTerrainElevation([borne.longitude, borne.latitude]);
      if (hauteur === null) return;
      let maquette = this.maquettes.get(borne.id);
      if (!maquette) { maquette = creerMaquetteStation(borne, this.ressources); this.maquettes.set(borne.id, maquette); this.scene.add(maquette); changement = true; }
      const position = MercatorCoordinate.fromLngLat([borne.longitude, borne.latitude], hauteur);
      const hauteurLocale = (position.z - this.origine.z) / echelle;
      if (maquette.position.y !== hauteurLocale) changement = true;
      maquette.position.set((position.x - this.origine.x) / echelle, hauteurLocale, (this.origine.y - position.y) / echelle);
      maquette.scale.setScalar(position.meterInMercatorCoordinateUnits() / echelle);
    });
    this.scene.updateMatrixWorld(true);
    if (changement) this.carte.triggerRepaint();
  }

  setMode(nuit) {
    this.nuit = nuit;
    if (!this.scene) return;
    this.hemisphere.intensity = nuit ? .25 : 1.8;
    this.soleil.color.set(nuit ? '#a6bcec' : '#ffffff');
    this.soleil.intensity = nuit ? .3 : 2.2;
    this.ressources.materiaux.ecran.emissiveIntensity = nuit ? 2.2 : 1.3;
    Object.values(this.ressources.couleurs).forEach((materiau) => { materiau.emissiveIntensity = nuit ? 2.5 : .4; });
    this.carte.triggerRepaint();
  }

  rendre(options) {
    if (!this.origine || !this.maquettes.size || this.carte.getZoom() < 14) return;
    const flottant = this.carte.getZoom() > 15;
    this.maquettes.forEach((maquette) => { maquette.getObjectByName('liaison-repere').visible = flottant; });
    const facteur = this.origine.meterInMercatorCoordinateUnits();
    const transformation = new THREE.Matrix4().makeTranslation(this.origine.x, this.origine.y, this.origine.z).scale(new THREE.Vector3(facteur, -facteur, facteur));
    this.camera.projectionMatrix.fromArray(options.defaultProjectionData.mainMatrix).multiply(transformation);
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
    this.renderer.resetState();
    this.renderer.render(this.scene, this.camera);
    this.renderer.resetState();
  }

  dispose() {
    this.carte.off('click', this.cliquer);
    this.maquettes.forEach(retirerMaquetteStation);
    this.maquettes.clear();
    this.soleil?.shadow.dispose();
    if (this.ressources) libererRessourcesStation(this.ressources);
    this.renderer?.dispose();
    this.scene = null;
    this.origine = null;
  }
}
