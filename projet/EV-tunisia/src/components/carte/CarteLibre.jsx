import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Map as Carte, LngLatBounds, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import '../../relief.css';
import CarteTunisie from './CarteTunisie';
import { styleCarte, cadrerZone, cadrerTunisie, cadrerReseau, margesReseau } from '../../utils/carteLibre';
import { creerReperes, peindreReperes } from './reperesLibre';
import { suivreColonnes } from './interactionsColonnes';
import { ReliefLibre } from './reliefLibre';
import OutilsRelief from './OutilsRelief';

setWorkerUrl(workerUrl);
const duree = (valeur) => matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : valeur;

const CarteLibre = forwardRef(function CarteLibre({ bornes, idSelectionnee, onSelection, onDeselection, onAltitude, maintenant, vue = '2d', format = 'hero', recadrer = false, trajetA1 = 0, cibleInitiale = 0, onErreur }, ref) {
  const conteneur = useRef(null);
  const carte = useRef(null);
  const repli = useRef(null);
  const reperes = useRef([]);
  const relief = useRef(null);
  const propsRef = useRef();
  propsRef.current = { bornes, idSelectionnee, onSelection, onDeselection, onAltitude, onErreur, onVol: (borne) => relief.current?.active && relief.current.flyTo(borne) };
  const [planPret, setPlanPret] = useState(null);
  const [erreur, setErreur] = useState(false);
  const [etatRelief, setEtatRelief] = useState(null);
  const locale = format === 'mini' || format === 'fiche';
  const zoomLocal = format === 'fiche' ? 12.5 : 11;
  const selectionnee = bornes.find((borne) => borne.id === idSelectionnee);
  const stationsAffichees = bornes.map((borne) => borne.id).join(',');
  const cadrer = (plan, delai) => format === 'complete' ? cadrerReseau(plan, delai) : cadrerTunisie(plan, delai);
  const allerVers = (borne, zoom, delai = 900) => {
    if (relief.current?.active) relief.current.flyTo(borne);
    else if (carte.current) carte.current.flyTo({ center: [borne.longitude, borne.latitude], zoom: zoom ?? Math.max(carte.current.getZoom(), 9.5), duration: duree(delai) });
    else repli.current?.flyTo(borne);
  };
  useEffect(() => {
    let plan;
    try {
      const borne = propsRef.current.bornes.find((station) => station.id === propsRef.current.idSelectionnee);
      plan = new Carte({
        container: conteneur.current, style: styleCarte(), center: borne ? [borne.longitude, borne.latitude] : [9.6, 34],
        zoom: locale ? zoomLocal : 5.5, interactive: format !== 'mini', scrollZoom: format === 'complete', maxPitch: 70,
        attributionControl: { compact: false }, renderWorldCopies: false,
      });
    } catch {
      setErreur(true);
      propsRef.current.onErreur?.();
      return;
    }
    carte.current = plan;
    let retirerInfobulle = () => {};
    if (!locale) cadrer(plan, 0);
    plan.on('style.load', () => {
      relief.current = new ReliefLibre(plan, propsRef, format, setEtatRelief);
      setPlanPret(plan);
      retirerInfobulle = suivreColonnes(plan, propsRef);
    });
    const observer = new ResizeObserver(() => plan.resize());
    observer.observe(conteneur.current);
    return () => { observer.disconnect(); retirerInfobulle(); relief.current?.dispose(); relief.current = null; reperes.current.forEach(({ marqueur }) => marqueur.remove()); plan.remove(); carte.current = null; };
  }, [format]);
  useEffect(() => {
    if (!planPret || planPret !== carte.current) return;
    reperes.current = creerReperes(carte.current, bornes, maintenant, (borne) => propsRef.current.onSelection?.(borne));
    relief.current.setBornes();
    peindreReperes(reperes.current, idSelectionnee, vue);
    return () => { reperes.current.forEach(({ marqueur }) => marqueur.remove()); reperes.current = []; };
  }, [planPret, bornes, maintenant]);
  useEffect(() => {
    if (!planPret || planPret !== carte.current) return;
    peindreReperes(reperes.current, idSelectionnee, vue);
    if (!locale) {
      if (vue === '3d') relief.current.activer();
      else { relief.current.desactiver(); cadrer(carte.current, duree(600)); }
    }
  }, [planPret, vue, format]);
  useEffect(() => {
    if (!planPret || planPret !== carte.current) return;
    peindreReperes(reperes.current, idSelectionnee, vue);
    const borne = propsRef.current.bornes.find((station) => station.id === idSelectionnee);
    if (locale && borne) carte.current.easeTo({ center: [borne.longitude, borne.latitude], zoom: zoomLocal, duration: duree(700) });
    if (vue === '3d') relief.current.actualiserSelection();
  }, [planPret, idSelectionnee, format, vue]);
  useEffect(() => {
    if (!planPret || planPret !== carte.current || locale || vue === '3d') return;
    if (recadrer && bornes.length) {
      const limites = bornes.reduce((cadre, borne) => cadre.extend([borne.longitude, borne.latitude]), new LngLatBounds());
      cadrerZone(carte.current, limites, { padding: format === 'complete' ? margesReseau(carte.current) : 60, maxZoom: 12, duration: duree(600) });
    } else if (format === 'complete' && !recadrer) cadrerReseau(carte.current, duree(600));
  }, [planPret, stationsAffichees, recadrer, format, vue]);
  useEffect(() => {
    if (planPret && planPret === carte.current && trajetA1) cadrerZone(carte.current, [[10.3, 35.15], [10.8, 36.9]], { padding: { top: 60, bottom: 190, left: 40, right: 60 }, pitch: 0, bearing: 0, duration: duree(1200) });
  }, [planPret, trajetA1]);
  useEffect(() => {
    const borne = propsRef.current.bornes.find((station) => station.id === cibleInitiale);
    if (planPret && planPret === carte.current && borne) allerVers(borne, 10, 1400);
  }, [planPret, cibleInitiale]);
  useImperativeHandle(ref, () => ({
    zoomer: (ecart) => carte.current ? carte.current.zoomTo(carte.current.getZoom() + ecart, { duration: duree(300) }) : repli.current?.zoomer(ecart),
    recentrer: () => {
      if (!carte.current) repli.current?.vueEnsemble();
      else if (vue === '3d') relief.current.vueEnsemble();
      else cadrer(carte.current, duree(800));
    },
    flyTo: (borne) => allerVers(borne),
  }), [vue, format]);
  return <div className="carte-libre">
    <div className="surface-libre" ref={conteneur} />
    {vue === '3d' && etatRelief && relief.current && !erreur && <OutilsRelief etat={etatRelief} moteur={relief.current} pleinEcran={() => document.fullscreenElement ? document.exitFullscreen() : conteneur.current.closest('.carte-principale, .carte-hero').requestFullscreen()} />}
    {erreur && <div className="repli-carte"><CarteTunisie ref={repli} bornes={bornes} idSelectionnee={idSelectionnee} onSelection={onSelection ?? (() => {})} maintenant={maintenant} centre={locale && selectionnee ? [selectionnee.latitude, selectionnee.longitude] : undefined} zoom={locale ? zoomLocal : undefined} /><p role="status">Ce navigateur ne prend pas en charge WebGL. La carte 2D reste accessible.</p></div>}
  </div>;
});
export default CarteLibre;
