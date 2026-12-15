/**
 * Configuração central do produto, checkout externo (Eduzz), preço e rastreamento.
 * Preencha estes campos com os dados reais antes de publicar.
 * Nunca armazene chaves privadas ou dados bancários aqui.
 */
export const PRODUCT_CONFIG = {
  title: 'Manual do Estudo Ativo',
  subtitle: 'Hackeando o Aprendizado',
  promise: 'Como Aprender Mais em Menos Tempo com Base na Neurociência',
  author: 'Walter Santos',
  editionYear: 2026,
  format: 'E-book Digital em PDF',
  pagesCount: 94, // Conforme arquivo oficial do livro (94 páginas)

  // Preço configurável: defina um valor numérico (ex: 47.90) ou mantenha null enquanto não definido
  price: null as number | null,
  currency: 'BRL',
  pricePendingLabel: 'Valor oficial será definido no lançamento',

  // URL do checkout externo (Eduzz) — substitua pelo seu link real de checkout Eduzz
  checkoutUrl: '',
  checkoutPlatformName: 'Eduzz',

  // Informações de contato e páginas legais (preencher antes da publicação)
  contactEmail: '', // Ex: 'contato@seudominio.com.br'
  privacyPolicyUrl: '#politica-de-privacidade',
  termsOfUseUrl: '#termos-de-uso',

  // Rastreamento futuro (deixe vazio para não carregar scripts até estar pronto)
  analytics: {
    ga4MeasurementId: '', // Ex: 'G-XXXXXXXXXX'
    metaPixelId: '',      // Ex: '123456789012345'
  },
} as const;

export function formatProductPrice(price: number | null): string | null {
  if (price === null || Number.isNaN(price)) return null;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: PRODUCT_CONFIG.currency,
  }).format(price);
}
