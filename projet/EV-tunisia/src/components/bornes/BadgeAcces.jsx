import { HelpCircle, Lock } from 'lucide-react';
import { libellesAcces, descriptionsAcces } from '../../utils/acces';

const BadgeAcces = ({ borne }) => borne.acces === 'public' ? null : (
  <span className="badge-acces" title={descriptionsAcces[borne.acces]}>{borne.acces === 'nonCommunique' ? <HelpCircle size={12} strokeWidth={1.75} aria-hidden="true" /> : <Lock size={12} strokeWidth={1.75} aria-hidden="true" />}{libellesAcces[borne.acces]}</span>
);
export default BadgeAcces;
