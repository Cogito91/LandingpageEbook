import { PRODUCT_CONFIG } from '../config/product';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Inicializa GA4 e Meta Pixel dinamicamente apenas se os IDs reais
 * estiverem configurados em src/config/product.ts.
 */
export function initTracking(): void {
  const { ga4MeasurementId, metaPixelId } = PRODUCT_CONFIG.analytics;

  if (ga4MeasurementId && !document.getElementById('ga4-script')) {
    const script = document.createElement('script');
    script.id = 'ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId);
  }

  if (metaPixelId && !document.getElementById('meta-pixel-script')) {
    const script = document.createElement('script');
    script.id = 'meta-pixel-script';
    script.text = `
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${metaPixelId}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);
  }
}

/**
 * Registra cliques nos botões de compra para análise de conversão (GA4 / Meta Pixel / dataLayer).
 */
export function trackCheckoutClick(placement: string): void {
  const payload = {
    event: 'begin_checkout',
    item_name: PRODUCT_CONFIG.title,
    placement,
    checkout_platform: PRODUCT_CONFIG.checkoutPlatformName,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'begin_checkout', {
      currency: PRODUCT_CONFIG.currency,
      value: PRODUCT_CONFIG.price ?? undefined,
      items: [{ item_name: PRODUCT_CONFIG.title }],
      placement,
    });
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      content_name: PRODUCT_CONFIG.title,
      placement,
    });
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
