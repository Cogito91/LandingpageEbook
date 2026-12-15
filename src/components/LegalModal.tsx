import { useEffect } from 'react';
import { X } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';

export type ModalKind = 'privacy' | 'terms' | 'checkout-pending' | null;

interface LegalModalProps {
  activeModal: ModalKind;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#C9A44C]/30 bg-[#121212] p-6 text-[#F7F6F2] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-5 right-5 cursor-pointer rounded-lg p-2 text-[#B5B2A8] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {activeModal === 'checkout-pending' && (
          <>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A44C] uppercase">
              Checkout externo ({PRODUCT_CONFIG.checkoutPlatformName})
            </p>
            <h2 id="modal-title" className="mt-2 text-2xl font-bold text-white">
              Checkout em configuração
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B5B2A8] sm:text-base">
              Esta landing page já está preparada para direcionar o comprador ao checkout seguro da{' '}
              <strong className="text-white">{PRODUCT_CONFIG.checkoutPlatformName}</strong> com
              entrega automática do PDF.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B2A8]">
              Para ativar o botão de compra, preencha o campo{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#E5C76B]">
                checkoutUrl
              </code>{' '}
              (e o preço em{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#E5C76B]">
                price
              </code>
              ) no arquivo{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#E5C76B]">
                src/config/product.ts
              </code>
              .
            </p>
          </>
        )}

        {activeModal === 'privacy' && (
          <>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A44C] uppercase">
              Documento legal
            </p>
            <h2 id="modal-title" className="mt-2 text-2xl font-bold text-white">
              Política de Privacidade
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#B5B2A8]">
              <p>
                Esta página tem finalidade informativa e comercial para apresentação do e-book{' '}
                <strong className="text-white">{PRODUCT_CONFIG.title}</strong>, de{' '}
                {PRODUCT_CONFIG.author}.
              </p>
              <p>
                Não coletamos nem armazenamos dados de cartão de crédito ou informações bancárias
                neste site. Ao clicar para comprar, você é direcionado ao ambiente seguro da
                plataforma de pagamentos externa ({PRODUCT_CONFIG.checkoutPlatformName}), que
                processa a transação conforme sua própria política de privacidade.
              </p>
              <p>
                Quando ativadas, ferramentas de métricas de acesso (como Google Analytics ou pixel
                de anúncios) poderão utilizar cookies para mensuração estatística de navegação e
                cliques nos botões de compra.
              </p>
            </div>
          </>
        )}

        {activeModal === 'terms' && (
          <>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A44C] uppercase">
              Documento legal
            </p>
            <h2 id="modal-title" className="mt-2 text-2xl font-bold text-white">
              Termos de Uso e Direitos Autorais
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#B5B2A8]">
              <p>
                Copyright © {PRODUCT_CONFIG.editionYear} {PRODUCT_CONFIG.author}. Todos os direitos
                reservados.
              </p>
              <p>
                A aquisição do e-book <strong>{PRODUCT_CONFIG.title}</strong> concede uma licença
                pessoal e intransferível de leitura em formato digital PDF.
              </p>
              <p>
                Nenhuma parte desta publicação pode ser reproduzida, distribuída, compartilhada ou
                transmitida por qualquer forma ou meio sem a permissão prévia por escrito do autor,
                exceto nos casos de breves citações e usos não comerciais permitidos pela lei de
                direitos autorais.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
