import { useMemo, useState } from 'react';
import { appliquerFiltres } from '../utils/filtres';

const useFiltresBornes = (bornes, maintenant) => {
  const [terme, setTerme] = useState('');
  const [statut, setStatut] = useState('toutes');
  const [puissanceMin, setPuissanceMin] = useState(0);
  const [ville, setVille] = useState('toutes');
  const [acces, setAcces] = useState('tous');
  const [operateur, setOperateur] = useState('tous');
  const bornesFiltrees = useMemo(
    () => appliquerFiltres(bornes, { terme, statut, puissanceMin, ville, acces, operateur }, maintenant),
    [bornes, terme, statut, puissanceMin, ville, acces, operateur, maintenant],
  );
  const reinitialiser = () => {
    setTerme('');
    setStatut('toutes');
    setPuissanceMin(0);
    setVille('toutes');
    setAcces('tous');
    setOperateur('tous');
  };
  return { terme, setTerme, statut, setStatut, puissanceMin, setPuissanceMin,
    ville, setVille, acces, setAcces, operateur, setOperateur, bornesFiltrees, reinitialiser };
};
export default useFiltresBornes;
