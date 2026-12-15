import { ArrowRight } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import { trackCheckoutClick } from '../lib/tracking';

interface CheckoutButtonProps {
  placement: string;
  label?: string;
  className?: string;
  onPendingCheckout?: () => void;
}

export function CheckoutButton({
  placement,
  label = 'QUERO MEU E-BOOK',
  className = '',
  onPendingCheckout,
}: CheckoutButtonProps) {
  const hasCheckoutUrl = Boolean(PRODUCT_CONFIG.checkoutUrl.trim());

  const handleClick = () => {
    trackCheckoutClick(placement);
    if (!hasCheckoutUrl && onPendingCheckout) {
      onPendingCheckout();
    }
  };

  if (hasCheckoutUrl) {
    return (
      <a
        href={PRODUCT_CONFIG.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`btn-gold inline-flex items-center justify-center gap-3 rounded-lg px-7 py-4 text-sm font-extrabold tracking-wider uppercase sm:text-base ${className}`}
      >
        <span>{label}</span>
        <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn-gold inline-flex cursor-pointer items-center justify-center gap-3 rounded-lg px-7 py-4 text-sm font-extrabold tracking-wider uppercase sm:text-base ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </button>
  );
}
