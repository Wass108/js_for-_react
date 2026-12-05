import CarteBorne from './CarteBorne';

const ListeBornes = ({ bornes, maintenant }) => (
  <div className="liste-stations">{bornes.map((borne) => <CarteBorne key={borne.id} borne={borne} maintenant={maintenant} />)}</div>
);
export default ListeBornes;
