import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Crosshair, Plus, Minus } from 'lucide-react';
import bornes from '../data/bornes';
import CarteLibre from '../components/carte/CarteLibre';
import FicheCarte from '../components/carte/FicheCarte';
import FiltresRapides from '../components/recherche/FiltresRapides';
import ListeCarte from '../components/carte/ListeCarte';
import { trierBornes } from '../utils/filtres';
import FiltresAcces from '../components/recherche/FiltresAcces';

const PageCarte = ({ filtres, maintenant }) => {
  const carte = useRef(null);
  const [parametres, setParametres] = useSearchParams();
  const vue = parametres.get('vue') === '3d' ? '3d' : '2d';
  const cibleInitiale = Number(parametres.get('station'));
  const [idSelectionnee, setIdSelectionnee] = useState(cibleInitiale || 6);
  const [panneauOuvert, setPanneauOuvert] = useState(false);
  const [sansWebgl, setSansWebgl] = useState(false);
  const [altitude, setAltitude] = useState(null);
  const { setTerme, setStatut, setPuissanceMin, setVille, setAcces, setOperateur } = filtres;
  useEffect(() => {
    if (bornes.some((borne) => borne.id === cibleInitiale)) {
      setIdSelectionnee(cibleInitiale);
      setTerme('');
      setStatut('toutes');
      setPuissanceMin(0);
      setVille('toutes');
      setAcces('tous');
      setOperateur('tous');
    }
  }, [cibleInitiale, setTerme, setStatut, setPuissanceMin, setVille, setAcces, setOperateur]);
  useEffect(() => {
    const touche = (evenement) => { if (evenement.key === 'Escape') setIdSelectionnee(null); };
    addEventListener('keydown', touche);
    return () => removeEventListener('keydown', touche);
  }, []);
  const selectionnee = idSelectionnee === null ? null : filtres.bornesFiltrees.find((borne) => borne.id === idSelectionnee) ?? filtres.bornesFiltrees[0];
  const stations = trierBornes(filtres.bornesFiltrees, 'nom');
  const rechercheActive = Boolean(filtres.terme || filtres.statut !== 'toutes' || filtres.puissanceMin || filtres.ville !== 'toutes' || filtres.acces !== 'tous' || filtres.operateur !== 'tous');
  const changerVue = (choix) => setParametres((actuels) => {
    const suivants = new URLSearchParams(actuels);
    if (choix === '3d') suivants.set('vue', '3d');
    else suivants.delete('vue');
    return suivants;
  }, { replace: true });
  const selectionner = (borne) => { setIdSelectionnee(borne.id); setPanneauOuvert(false); };
  const centrer = (borne) => { selectionner(borne); carte.current.flyTo(borne); };
  return <div className="page-carte">
    <aside className={'panneau-carte ' + (panneauOuvert ? 'panneau-ouvert' : '')} aria-label="Recherche et stations">
      <button className="poignee-panneau" aria-expanded={panneauOuvert} onClick={() => setPanneauOuvert(!panneauOuvert)}><span />{filtres.bornesFiltrees.length} stations · Recherche et filtres</button>
      <div className="entete-panneau-carte"><div><h1>Carte du réseau</h1><span aria-live="polite">{filtres.bornesFiltrees.length} stations sur {bornes.length}</span></div>
        <label className="recherche-stations"><Search size={16} strokeWidth={1.75} /><span className="sr-seul">Rechercher une station</span><input type="search" placeholder="Ville, station, opérateur…" value={filtres.terme} onChange={(evenement) => filtres.setTerme(evenement.target.value)} /></label>
        <FiltresRapides bornes={bornes} filtres={filtres} maintenant={maintenant} />
        <FiltresAcces bornes={bornes} filtres={filtres} />
      </div>
      <ListeCarte bornes={stations} idSelectionnee={selectionnee?.id} centrer={centrer} maintenant={maintenant} reinitialiser={filtres.reinitialiser} />
    </aside>
    <section className={'carte-principale mode-' + vue} aria-label="Carte interactive de Tunisie">
      <CarteLibre ref={carte} bornes={filtres.bornesFiltrees} idSelectionnee={selectionnee?.id} onSelection={selectionner} onDeselection={() => setIdSelectionnee(null)} onAltitude={setAltitude} maintenant={maintenant} vue={vue} format="complete" recadrer={rechercheActive} cibleInitiale={cibleInitiale} onErreur={() => { setSansWebgl(true); changerVue('2d'); }} />
      <div className="outils-carte-hero"><div className="segments-carte" aria-label="Vue de la carte">{['2d', '3d'].map((choix) => <button key={choix} aria-pressed={vue === choix} disabled={choix === '3d' && sansWebgl} onClick={() => changerVue(choix)}>{choix.toUpperCase()}</button>)}</div>
        <div className="zoom-carte"><button aria-label="Zoomer" onClick={() => carte.current.zoomer(1)}><Plus size={17} /></button><button aria-label="Dézoomer" onClick={() => carte.current.zoomer(-1)}><Minus size={17} /></button><button aria-label="Recentrer" onClick={() => carte.current.recentrer()}><Crosshair size={15} /></button></div>
      </div>
      <div className="legende-hero"><span><i className="ouverte" />Ouverte</span><span><i />Horaires non publiés</span><span><i className="rapide" />≥ 50 kW</span>{vue === '3d' && <span className="aide-3d">Clic droit pour pivoter</span>}</div>
      {selectionnee && <FicheCarte borne={selectionnee} maintenant={maintenant} altitude={vue === '3d' ? altitude : null} vue3d={vue === '3d'} onFermer={() => setIdSelectionnee(null)} />}
    </section>
  </div>;
};
export default PageCarte;
