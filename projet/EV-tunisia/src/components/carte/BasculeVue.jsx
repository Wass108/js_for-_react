const BasculeVue = ({ vue, changerVue, sansWebgl = false }) => (
  <div className="bascule-vue" role="group" aria-label="Affichage de la carte">
    {['2d', '3d'].map((choix) => <button key={choix} aria-pressed={vue === choix} disabled={choix === '3d' && sansWebgl} onClick={() => changerVue(choix)}>{choix.toUpperCase()}</button>)}
  </div>
);
export default BasculeVue;
