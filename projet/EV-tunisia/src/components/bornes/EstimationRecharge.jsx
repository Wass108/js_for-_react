import { useState } from 'react';
import { estimerRecharge } from '../../utils/recharge';
import { formaterDuree, formaterNombre } from '../../utils/format';

const profils = [{ nom: 'Citadine', capacite: 40 }, { nom: 'Compacte', capacite: 60 }, { nom: 'SUV', capacite: 80 }];

const EstimationRecharge = ({ borne }) => {
  const [capacite, setCapacite] = useState(60);
  if (borne.puissance === null) return <section className="estimation-recharge"><h2>Temps de recharge</h2><p>Puissance non communiquée. Le temps de recharge ne peut pas être calculé.</p></section>;
  return <section className="estimation-recharge"><h2>Temps de recharge</h2><p>De 20 à 80 %, à <span className="nombre">{borne.puissance ?? '—'} kW</span> constants.</p>
    <div className="profils-batterie">{profils.map((profil) => <button key={profil.nom} aria-pressed={capacite === profil.capacite} onClick={() => setCapacite(profil.capacite)}><span>{profil.nom}</span><strong>{profil.capacite} kWh</strong></button>)}</div>
    <label htmlFor="capacite">Capacité de batterie<strong>{capacite} kWh</strong></label>
    <input id="capacite" type="range" min="20" max="120" step="5" value={capacite} onChange={(evenement) => setCapacite(Number(evenement.target.value))} />
    <div className="estimation-resultat" aria-live="polite"><strong>{formaterDuree(estimerRecharge(capacite, borne.puissance))}</strong><span>≈ {formaterNombre(capacite * .6)} kWh ajoutés</span></div>
    <small>Estimation théorique. Le véhicule, la température et le partage de puissance peuvent allonger la durée.</small>
  </section>;
};
export default EstimationRecharge;
