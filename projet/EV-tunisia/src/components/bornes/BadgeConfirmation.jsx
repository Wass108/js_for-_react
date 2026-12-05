import { AlertTriangle } from 'lucide-react';

const BadgeConfirmation = ({ borne }) => borne.aConfirmer ? (
  <span className="badge-confirmation" title="Borne signalée par la communauté, non vérifiée"><AlertTriangle size={12} strokeWidth={1.75} aria-hidden="true" />À confirmer</span>
) : null;
export default BadgeConfirmation;
