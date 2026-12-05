const attributionRelief = 'Relief : <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles (Mapzen / AWS Open Data)</a>, données SRTM, GMTED, ETOPO1';
const attributionMaptiler = '<a href="https://www.maptiler.com/copyright/">© MapTiler</a> <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>';

const attributionEox = 'Imagerie : <a href="https://maps.eox.at/">Sentinel-2 cloudless 2020 par EOX IT Services</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>), données Copernicus Sentinel modifiées';
const tuilesEox = ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg'];

export const satelliteFond = { type: 'raster', tileSize: 256, maxzoom: 6, tiles: tuilesEox, attribution: attributionEox };

export const sourcesRelief = (cle = '') => {
  const maptiler = Boolean(cle.trim());
  const relief = maptiler ? {
    type: 'raster-dem', url: 'https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=' + encodeURIComponent(cle.trim()),
    tileSize: 512, maxzoom: 14, encoding: 'mapbox', attribution: attributionMaptiler,
  } : {
    type: 'raster-dem', tileSize: 256, maxzoom: 14, encoding: 'terrarium',
    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], attribution: attributionRelief,
  };
  const satellite = maptiler ? {
    type: 'raster', url: 'https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=' + encodeURIComponent(cle.trim()),
    tileSize: 512, maxzoom: 22, attribution: attributionMaptiler,
  } : {
    type: 'raster', tileSize: 256, maxzoom: 15, tiles: tuilesEox, attribution: attributionEox,
  };
  return { relief, 'relief-ombrage': { ...relief }, satellite };
};
