import { useEffect } from 'react';

const useApparition = (chemin) => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observateur = new IntersectionObserver((entrees) => {
      entrees.map((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add('visible');
          observateur.unobserve(entree.target);
        }
        return entree;
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('[data-apparition]').forEach((section) => {
      section.classList.add('apparition');
      observateur.observe(section);
    });
    return () => observateur.disconnect();
  }, [chemin]);
};
export default useApparition;
