import * as THREE from 'three';
import { configurationMaquette, hauteurMaquette } from '../../utils/maquettes.js';
import { couleurFaisceau } from '../../utils/faisceaux.js';
import { creerTexturesStation } from './texturesStation.js';

export const creerRessourcesStation = () => {
  const textures = creerTexturesStation();
  const cables = [[1.5, .25], [2, .6], [1.8, .2]].map(([hauteur, profondeur]) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(.16, hauteur * .72, profondeur / 2 + .02), new THREE.Vector3(.6, .85, .7),
    new THREE.Vector3(.48, .2, .9), new THREE.Vector3(.08, .7, .65), new THREE.Vector3(.16, hauteur * .65, profondeur / 2 + .02),
  ]), 24, .03, 6, false));
  const materiaux = {
    beton: new THREE.MeshStandardMaterial({ color: '#e4e9e6', map: textures.beton, bumpMap: textures.beton, bumpScale: .012, roughness: .9 }),
    blanc: new THREE.MeshStandardMaterial({ color: '#f0eee7', roughness: .65, metalness: .1 }),
    lignes: new THREE.MeshStandardMaterial({ color: '#ffffff', map: textures.marquage, roughness: .95 }),
    noir: new THREE.MeshStandardMaterial({ color: '#11171c', roughness: .95 }),
    ecran: new THREE.MeshStandardMaterial({ color: '#ffffff', map: textures.ecran, metalness: .2, roughness: .15, emissive: '#b5e7ff', emissiveMap: textures.ecran, emissiveIntensity: 1.3 }),
    recharge: new THREE.MeshStandardMaterial({ map: textures.recharge, transparent: true, depthWrite: false, roughness: .9, polygonOffset: true, polygonOffsetFactor: -1 }),
  };
  const couleurs = Object.fromEntries(['#11f231', '#f6b94b', '#9bb4cd'].map((couleur) => [couleur, new THREE.MeshStandardMaterial({ color: couleur, emissive: couleur, emissiveIntensity: .4, roughness: .35 })]));
  const reperes = Object.fromEntries(['#11f231', '#f6b94b', '#9bb4cd'].map((couleur) => [couleur, new THREE.LineBasicMaterial({ color: couleur, depthTest: false, depthWrite: false, transparent: true, opacity: .8, toneMapped: false })]));
  const ligne = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)]);
  return { cube: new THREE.BoxGeometry(1, 1, 1), plan: new THREE.PlaneGeometry(1, 1), cables, textures, materiaux, couleurs, ligne, reperes };
};

const instances = (groupe, nom, geometrie, materiau, positions) => {
  const mesh = new THREE.InstancedMesh(geometrie, materiau, positions.length);
  mesh.name = nom;
  const objet = new THREE.Object3D();
  positions.forEach(({ position, taille = [1, 1, 1], rotation = 0 }, index) => {
    objet.position.set(...position);
    objet.scale.set(...taille);
    objet.rotation.set(rotation, 0, 0);
    objet.updateMatrix();
    mesh.setMatrixAt(index, objet.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  groupe.add(mesh);
  return mesh;
};

export const creerMaquetteStation = (borne, ressources) => {
  const groupe = new THREE.Group();
  groupe.name = borne.nom;
  groupe.userData.stationId = borne.id;
  const liaison = new THREE.Line(ressources.ligne, ressources.reperes[couleurFaisceau(borne)]);
  liaison.name = 'liaison-repere';
  liaison.scale.y = hauteurMaquette(borne) + 25;
  liaison.renderOrder = 10;
  liaison.visible = false;
  groupe.add(liaison);
  const { bornes, places, courantContinu, auvent, porsche } = configurationMaquette(borne);
  const { cube, plan, materiaux, couleurs, cables } = ressources;
  const hauteur = porsche ? .6 : courantContinu ? 2 : 1.5;
  const largeur = porsche ? .45 : courantContinu ? .8 : .35;
  const profondeur = porsche ? .2 : courantContinu ? .6 : .25;
  const base = porsche ? 1.35 : .15;
  const couleur = couleurs[couleurFaisceau(borne)];
  const dalle = instances(groupe, 'dalle', cube, materiaux.beton, [{ position: [0, .075, 0], taille: [14, .15, 9] }]);
  dalle.receiveShadow = true;
  if (auvent) {
    instances(groupe, 'poteaux', cube, materiaux.blanc, [-6, 6].map((x) => ({ position: [x, 2.55, -2.9], taille: [.2, 4.8, .2] })));
    const toit = instances(groupe, 'auvent', cube, materiaux.blanc, [{ position: [0, 5.125, -.8], taille: [13.4, .35, 6] }]);
    toit.castShadow = true;
    instances(groupe, 'bandeau-auvent', cube, couleur, [{ position: [0, 5.1, 2.24], taille: [13.3, .08, .08] }]);
  }
  const lignes = [];
  const pictogrammes = [];
  for (let place = 0; place < places; place++) {
    const x = (place - (places - 1) / 2) * 2.5;
    lignes.push({ position: [x - 1.19, .158, 1.2], taille: [.12, .012, 5] }, { position: [x + 1.19, .158, 1.2], taille: [.12, .012, 5] }, { position: [x, .158, -1.24], taille: [2.5, .012, .12] });
    pictogrammes.push({ position: [x, .17, 1.2], taille: [1.6, 1.6, 1], rotation: -Math.PI / 2 });
  }
  instances(groupe, 'lignes-places', cube, materiaux.lignes, lignes);
  instances(groupe, 'places', plan, materiaux.recharge, pictogrammes);
  const chargeurs = Array.from({ length: bornes }, (_, index) => (index - (bornes - 1) / 2) * 2.5);
  if (porsche) instances(groupe, 'poteaux-bornes', cube, materiaux.blanc, chargeurs.map((x) => ({ position: [x, .75, -2.4], taille: [.1, 1.2, .1] })));
  instances(groupe, 'bornes', cube, materiaux.blanc, chargeurs.map((x) => ({ position: [x, base + hauteur / 2, -2.4], taille: [largeur, hauteur, profondeur] })));
  instances(groupe, 'ecrans', cube, materiaux.ecran, chargeurs.map((x) => ({ position: [x, base + hauteur * .72, -2.39 + profondeur / 2], taille: [largeur * .8, hauteur * .28, .02] })));
  instances(groupe, 'bandeaux-bornes', cube, couleur, chargeurs.map((x) => ({ position: [x - largeur * .38, base + hauteur / 2, -2.38 + profondeur / 2], taille: [.045, hauteur * .75, .025] })));
  instances(groupe, 'cables', cables[porsche ? 2 : courantContinu ? 1 : 0], materiaux.noir, chargeurs.map((x) => ({ position: [x, .15, -2.4] })));
  return groupe;
};

export const retirerMaquetteStation = (groupe) => {
  groupe.traverse((objet) => { if (objet.isInstancedMesh) objet.dispose(); });
  groupe.removeFromParent();
};

export const libererRessourcesStation = (ressources) => {
  ressources.cube.dispose();
  ressources.plan.dispose();
  ressources.ligne.dispose();
  ressources.cables.forEach((geometrie) => geometrie.dispose());
  Object.values(ressources.textures).forEach((texture) => texture.dispose());
  Object.values(ressources.materiaux).concat(Object.values(ressources.couleurs), Object.values(ressources.reperes)).forEach((materiau) => materiau.dispose());
};
