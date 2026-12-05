import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

const preparerTexture = (largeur, hauteur, peindre, repetition = null) => {
  const canvas = document.createElement('canvas');
  canvas.width = largeur;
  canvas.height = hauteur;
  peindre(canvas.getContext('2d'));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  if (repetition) { texture.wrapS = RepeatWrapping; texture.wrapT = RepeatWrapping; texture.repeat.set(...repetition); }
  return texture;
};

const grain = (dessin, largeur, hauteur, fond, variation) => {
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      const bruit = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      const teinte = Math.round(fond + ((bruit - Math.floor(bruit)) - .5) * variation);
      dessin.fillStyle = 'rgb(' + teinte + ',' + teinte + ',' + teinte + ')';
      dessin.fillRect(x, y, 1, 1);
    }
  }
};

export const creerTexturesStation = () => ({
  beton: preparerTexture(128, 128, (dessin) => {
    grain(dessin, 128, 128, 202, 22);
    dessin.fillStyle = '#8e96991a';
    dessin.fillRect(0, 0, 128, 1);
    dessin.fillRect(0, 0, 1, 128);
  }, [7, 4.5]),
  marquage: preparerTexture(64, 64, (dessin) => grain(dessin, 64, 64, 244, 20), [1, 4]),
  recharge: preparerTexture(128, 128, (dessin) => {
    dessin.fillStyle = '#16b948';
    dessin.beginPath();
    dessin.moveTo(75, 10);
    [[30, 75], [58, 75], [49, 118], [100, 49], [69, 49]].forEach(([x, y]) => dessin.lineTo(x, y));
    dessin.closePath();
    dessin.fill();
    dessin.globalCompositeOperation = 'source-atop';
    dessin.fillStyle = '#ffffff30';
    for (let y = 0; y < 128; y += 5) dessin.fillRect(0, y, 128, 1);
  }),
  ecran: preparerTexture(128, 192, (dessin) => {
    dessin.fillStyle = '#082c47';
    dessin.fillRect(0, 0, 128, 192);
    dessin.strokeStyle = '#6fd8ff';
    dessin.lineWidth = 4;
    dessin.strokeRect(5, 5, 118, 182);
    dessin.fillStyle = '#d9f9ff';
    dessin.beginPath();
    dessin.moveTo(73, 25);
    [[38, 89], [62, 89], [52, 126], [94, 66], [69, 66]].forEach(([x, y]) => dessin.lineTo(x, y));
    dessin.closePath();
    dessin.fill();
    dessin.fillStyle = '#6fd8ff';
    dessin.fillRect(28, 145, 72, 5);
    dessin.fillRect(40, 162, 48, 4);
  }),
});
