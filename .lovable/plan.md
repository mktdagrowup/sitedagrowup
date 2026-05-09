## Adicionar Google Ads Conversion Tag

### Contexto
O site já possui Google Tag Manager (GTM-KFXG92WC) instalado no `index.html`. O usuário solicitou a adição do Google Ads tag de conversão (`AW-18125157953`).

### Alteração Proposta
Adicionar o script `gtag.js` do Google Ads no `<head>` do `index.html`, abaixo do GTM e antes do `</head>`, para rastreamento de conversões do Google Ads.

### Detalhes Técnicos
- Arquivo: `index.html`
- Posição: Dentro da tag `<head>`, após o bloco do Google Tag Manager e antes do `favicon`
- Código a ser inserido:
```html
<!-- Google tag (gtag.js) - Google Ads -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18125157953"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-18125157953');
</script>
```

### Observação
O site é um SPA React + Vite, então a inserção no `index.html` cobre todas as rotas.
