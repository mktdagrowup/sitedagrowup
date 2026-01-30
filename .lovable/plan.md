
# Plano: Atualizar Seção "Como Chegar"

## Objetivo
Substituir os placeholders na seção "Como chegar" da página Estrutura com os dados reais da escola e incorporar um mapa interativo do Google Maps.

---

## Dados da Localização

- **Endereço**: R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP
- **Referência**: Região central do Jardim Santo Antônio, de fácil acesso pelo centro de Santo André
- **Link Google Maps**: https://www.google.com/maps/search/?api=1&query=R.+Japão,+1058+-+Jd.+Santo+Antônio,+Santo+André+-+SP

---

## Alterações Propostas

### Arquivo: `src/pages/Estrutura.tsx`

**Seção "Como chegar" (linhas 236-287)**

1. **Atualizar texto descritivo**:
```
"Estamos localizados no Jd. Santo Antônio, em Santo André, com fácil acesso 
pelo centro da cidade. Contamos com estacionamento para embarque e 
desembarque dos alunos."
```

2. **Atualizar informações de endereço**:
   - Endereço: R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP
   - Referência: Próximo ao centro de Santo André

3. **Substituir placeholder do mapa por iframe do Google Maps**:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.123!2d-46.5234!3d-23.6456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sR.+Jap%C3%A3o%2C+1058+-+Jd.+Santo+Ant%C3%B4nio%2C+Santo+Andr%C3%A9+-+SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Localização Grow Up Escola Bilíngue"
/>
```

4. **Atualizar link do botão "Ver no Google Maps"**:
   - Link funcional para abrir no Google Maps com a busca pelo endereço

5. **Adicionar ícones visuais** (MapPin, Navigation) para melhor hierarquia visual

---

## Design Visual

- Mapa com bordas arredondadas (rounded-2xl) e sombra suave
- Aspecto 16:9 para o mapa em desktop, adaptativo em mobile
- Ícones coloridos (brand-blue/brand-green) nos detalhes do endereço
- Botão com ícone de navegação para abrir no app de mapas

---

## Resultado Esperado

A seção terá:
1. Endereço completo e legível
2. Mapa interativo do Google Maps incorporado
3. Botão funcional para abrir navegação
4. Visual profissional e consistente com o restante do site
