import { Popup } from 'maplibre-gl';
import { contenuInfobulle } from './infobulleBorne';

export const suivreColonnes = (carte, propsRef) => {
  const infobulle = new Popup({ closeButton: false, closeOnClick: false, className: 'infobulle-borne', offset: 12, maxWidth: '260px' });
  const station = (evenement) => propsRef.current.bornes.find((borne) => borne.id === evenement.features[0].properties.id);
  const survoler = (evenement) => {
    const borne = station(evenement);
    if (!borne) return;
    carte.getCanvas().style.cursor = 'pointer';
    infobulle.setLngLat(evenement.lngLat).setDOMContent(contenuInfobulle(borne)).addTo(carte);
  };
  const couches = ['marqueurs-relief', 'marqueurs-flottants', 'stations-eloignees'];
  const ecouteurs = [];
  const ecouter = (type, couche, action) => { carte.on(type, couche, action); ecouteurs.push([type, couche, action]); };
  couches.forEach((couche) => {
    ecouter('click', couche, (evenement) => {
      const borne = station(evenement);
      if (borne) { propsRef.current.onSelection?.(borne); propsRef.current.onVol?.(borne); }
    });
    ecouter('mouseenter', couche, survoler);
    ecouter('mousemove', couche, survoler);
    ecouter('mouseleave', couche, () => { carte.getCanvas().style.cursor = ''; infobulle.remove(); });
  });
  ecouter('click', 'groupes-relief', async (evenement) => {
    const groupe = evenement.features[0];
    const zoom = await carte.getSource('stations-relief').getClusterExpansionZoom(groupe.properties.cluster_id);
    carte.flyTo({ center: groupe.geometry.coordinates, zoom: Math.max(8.2, zoom), pitch: 60, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900 });
  });
  const cliquerVide = (evenement) => {
    if (evenement.originalEvent?.target !== carte.getCanvas()) return;
    const touchables = [...couches, 'groupes-relief'].filter((couche) => carte.getLayer(couche));
    if (touchables.length && carte.queryRenderedFeatures(evenement.point, { layers: touchables }).length) return;
    setTimeout(() => { if (!evenement.stationTouchee) propsRef.current.onDeselection?.(); });
  };
  carte.on('click', cliquerVide);
  return () => { infobulle.remove(); carte.off('click', cliquerVide); ecouteurs.forEach(([type, couche, action]) => carte.off(type, couche, action)); };
};
