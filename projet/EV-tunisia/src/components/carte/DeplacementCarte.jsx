import { forwardRef, useEffect, useImperativeHandle } from 'react';
import { useMap } from 'react-leaflet';

const DeplacementCarte = forwardRef(function DeplacementCarte({ bornes, centre, zoom }, ref) {
  const carte = useMap();
  useEffect(() => {
    if (centre) carte.setView(centre, zoom);
    else if (bornes.length) carte.fitBounds(bornes.map((borne) => [borne.latitude, borne.longitude]), { padding: [40, 40], maxZoom: 12, animate: false });
  }, [carte, bornes, centre, zoom]);
  useImperativeHandle(ref, () => ({
    zoomer: (ecart) => carte.setZoom(carte.getZoom() + ecart),
    flyTo: (borne) => carte.flyTo([borne.latitude, borne.longitude], 12, {
      animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    }),
    vueEnsemble: () => carte.fitBounds(bornes.map((borne) => [borne.latitude, borne.longitude]), { padding: [40, 40] }),
  }), [carte, bornes]);
  return null;
});
export default DeplacementCarte;
