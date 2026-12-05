export const libellesAcces = {
  public: 'Publique',
  abonnement: 'Sur abonnement',
  clients: 'Réservée aux clients',
  surDemande: 'Sur demande',
  privee: 'Privée',
  nonCommunique: 'Accès non communiqué',
};

export const descriptionsAcces = {
  public: 'Ouverte à tous.',
  abonnement: 'Accès soumis à un abonnement.',
  clients: 'Réservée aux clients de l’établissement.',
  surDemande: 'Accès sur demande préalable.',
  privee: 'Accès privé et restreint.',
  nonCommunique: 'Les conditions d’accès ne sont pas communiquées.',
};

export const libelleSource = (borne) => borne.source.includes('charge.tn') ? 'Source : charge.tn'
  : borne.source.includes('openchargemap.org') ? 'Fiche Open Charge Map' : 'Source opérateur';
