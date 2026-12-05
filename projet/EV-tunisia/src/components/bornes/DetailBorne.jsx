import EnteteStation from './EnteteStation';
import ChiffresStation from './ChiffresStation';
import CaracteristiquesStation from './CaracteristiquesStation';
import EstimationRecharge from './EstimationRecharge';

const DetailBorne = ({ borne, maintenant }) => (
  <>
    <EnteteStation borne={borne} maintenant={maintenant} />
    <ChiffresStation borne={borne} />
    <div className="conteneur fiche-corps"><CaracteristiquesStation borne={borne} /><EstimationRecharge borne={borne} /></div>
  </>
);
export default DetailBorne;
