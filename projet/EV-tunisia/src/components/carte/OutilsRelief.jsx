import { Compass, Maximize, Moon, Play, Square, Sun } from 'lucide-react';
import TunisieSvg from './TunisieSvg';

const OutilsRelief = ({ etat, moteur, pleinEcran }) => <>
  <div className="outils-relief" aria-label="Réglages de la vue 3D">
    <button type="button" disabled={etat.repli} onClick={() => moteur.setMode(!etat.nuit)} aria-label={etat.nuit ? 'Passer en mode jour' : 'Passer en mode nuit'}>{etat.nuit ? <Sun size={16} /> : <Moon size={16} />}</button>
    <button type="button" onClick={() => etat.visite ? moteur.visite.arreter() : moteur.visite.demarrer()}>{etat.visite ? <Square size={13} /> : <Play size={13} />}{etat.visite ? 'Arrêter' : 'Visite'}</button>
    <button type="button" aria-label="Remettre le nord en haut" onClick={() => moteur.carte.rotateTo(0, { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600 })}><Compass size={17} style={{ transform: 'rotate(' + -etat.bearing + 'deg)' }} /></button>
    <button type="button" aria-label="Plein écran" disabled={!document.fullscreenEnabled} onClick={pleinEcran}><Maximize size={16} /></button>
    <label>Relief <input type="range" aria-label="Relief" min="1" max="5" step="0.5" value={etat.relief} disabled={etat.repli} onChange={(evenement) => moteur.setRelief(Number(evenement.target.value))} /><output>×{etat.relief}</output></label>
  </div>
  <div className="legende-relief"><span><i />Publique</span><span><i className="ambre" />À confirmer</span><span><i className="restreinte" />Accès non public</span></div>
  {etat.charge && <div className="chargement-relief" role="status"><TunisieSvg titre="Tunisie" /><span>Chargement du relief et de l’imagerie…</span></div>}
  {etat.repli && <p className="message-repli-relief" role="status">Relief ou imagerie indisponible. Vue 3D simplifiée.</p>}
  {!etat.repli && etat.sourcesLibres && <p className="message-repli-relief" role="status">MapTiler indisponible. Imagerie EOX et Terrain Tiles.</p>}
  {etat.modelesIndisponibles && <p className="message-repli-relief" role="status">Maquettes indisponibles. Les marqueurs restent affichés.</p>}
</>;
export default OutilsRelief;
