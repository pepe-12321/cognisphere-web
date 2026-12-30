import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';

const MERCADO_PAGO_URL = 'https://link.mercadopago.com.mx/cognisphere';

export function DonationFab() {
  return (
    <a
      className="donation-fab"
      href={MERCADO_PAGO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donations for Cognisphere — open Mercado Pago in a new tab"
    >
      <span className="donation-fab-ring" aria-hidden="true" />
      <span className="donation-fab-icon" aria-hidden="true">
        <Heart size={15} strokeWidth={2.2} fill="currentColor" />
        <Sparkles size={10} className="donation-fab-spark" />
      </span>
      <span className="donation-fab-text">Donations for Cognisphere</span>
      <span className="donation-fab-arrow" aria-hidden="true">
        <ArrowUpRight size={13} strokeWidth={2.2} />
      </span>
    </a>
  );
}
