export const ajouterIconesStations = (carte) => Promise.all([
  ['station-verte', '#11f231'], ['station-ambre', '#f6b94b'], ['station-grise', '#9bb4cd'],
].map(([nom, couleur]) => new Promise((resolve, reject) => {
  if (carte.hasImage(nom)) { resolve(); return; }
  const image = new Image(64, 80);
  image.onload = () => { if (carte.getCanvas().isConnected && !carte.hasImage(nom)) carte.addImage(nom, image, { pixelRatio: 2 }); resolve(); };
  image.onerror = reject;
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="80" viewBox="0 0 64 80"><path d="M32 77 8 53V9h48v44Z" fill="#102033" stroke="' + couleur + '" stroke-width="4" stroke-linejoin="round"/><path d="m35 15-16 25h12l-3 18 17-27H33Z" fill="' + couleur + '"/></svg>');
})));
