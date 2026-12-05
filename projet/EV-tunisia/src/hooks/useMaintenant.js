import { useEffect, useState } from 'react';

const useMaintenant = () => {
  const [maintenant, setMaintenant] = useState(() => new Date());
  useEffect(() => {
    const minuterie = window.setInterval(() => setMaintenant(new Date()), 60000);
    return () => window.clearInterval(minuterie);
  }, []);
  return maintenant;
};
export default useMaintenant;
