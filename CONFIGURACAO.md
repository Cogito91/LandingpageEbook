# Guia de Configuração e Publicação — Manual do Estudo Ativo

## 1. Configurar Preço, Checkout (Eduzz) e Contato

Edite o arquivo [`src/config/product.ts`](src/config/product.ts):

- **`price`**: informe o valor numérico (ex.: `47.90`) ou mantenha `null` enquanto o preço não estiver definido.
- **`checkoutUrl`**: cole o link oficial de checkout do seu produto na Eduzz.
- **`contactEmail`**: informe o e-mail de suporte ao comprador.

## 2. Entrega Automática e DRM Social na Eduzz

A Eduzz possui entrega automatizada de PDFs após a confirmação do pagamento (via área de entrega/cliente ou Eduzz Membros) com suporte a **DRM Social** (marca d'água individualizada com dados do comprador, como nome, e-mail e/ou CPF).

- **Importante ao gerar o PDF final:** não aplique senha de restrição ou criptografia de bloqueio no arquivo PDF antes de enviá-lo para a Eduzz, pois travas prévias podem impedir a plataforma de estampar a marca d'água do comprador automaticamente.
- O DRM Social atua como mecanismo de identificação e desestímulo ao compartilhamento não autorizado (sem prometer proteção absoluta contra cópias).
- O PDF não fica hospedado publicamente nesta landing page.

## 3. Métricas (GA4 e Pixel) e Domínio Próprio

No mesmo arquivo [`src/config/product.ts`](src/config/product.ts):

- **`analytics.ga4MeasurementId`**: preencha com seu ID `G-XXXXXXXXXX`.
- **`analytics.metaPixelId`**: preencha com o ID do seu Pixel.
- Os cliques em todos os botões **QUERO MEU E-BOOK** já disparam automaticamente os eventos `begin_checkout` (GA4 / `dataLayer`) e `InitiateCheckout` (Meta Pixel), identificando o posicionamento (`hero`, `offer`, `faq_bottom`).
- Ao publicar em um domínio próprio, atualize também a tag `<link rel="canonical">` em [`index.html`](index.html).

## 4. Gerar build de produção

```bash
npm run build
```

Os arquivos finais estáticos serão gerados na pasta `dist/`, prontos para hospedagem quando você decidir publicar.
