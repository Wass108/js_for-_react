import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import Footer from './components/layout/Footer';
import Accueil from './pages/Accueil';
import PageCarte from './pages/PageCarte';
import PageBornes from './pages/PageBornes';
import PageDetail from './pages/PageDetail';
import PageStatistiques from './pages/PageStatistiques';
import NotFound from './pages/NotFound';
import bornes from './data/bornes';
import useFiltresBornes from './hooks/useFiltresBornes';
import useMaintenant from './hooks/useMaintenant';
import useApparition from './hooks/useApparition';

const App = () => {
  const maintenant = useMaintenant();
  const filtres = useFiltresBornes(bornes, maintenant);
  const { pathname } = useLocation();
  useApparition(pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Header />
      <main id="contenu">
        <Routes>
          <Route path="/" element={<Accueil maintenant={maintenant} />} />
          <Route path="/carte" element={<PageCarte filtres={filtres} maintenant={maintenant} />} />
          <Route path="/bornes" element={<PageBornes filtres={filtres} maintenant={maintenant} />} />
          <Route path="/bornes/:id" element={<PageDetail maintenant={maintenant} />} />
          <Route path="/statistiques" element={<PageStatistiques maintenant={maintenant} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {pathname !== '/carte' && <Footer />}
      <BottomNav />
    </>
  );
};

export default App;
