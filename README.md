# Vértice Motors — Plataforma Automotiva de Alto Padrão

Plataforma digital demonstrativa desenvolvida em **React**, **TypeScript**, **Tailwind CSS v4** e **Vite**, inspirada nas referências visuais de Porsche, Ferrari, Bentley, Aston Martin e Rolls-Royce, com paleta em preto, branco, cinza grafite e detalhes em dourado champagne.

## Funcionalidades

- **Página Inicial**: Banner cinematográfico ("Extraordinário por natureza"), navegação por 6 categorias, veículos em destaque, seção de curadoria automotiva personalizada e novidades editoriais.
- **Catálogo de Veículos**: Pesquisa inteligente e filtros por marca, modelo, categoria, preço, ano e quilometragem, ordenação por preço/ano/km, indicação de pronta entrega e botões rápidos para favoritos e comparador.
- **Página Individual do Veículo**: Galeria interativa com ampliação e diagrama dimensional SVG, especificações organizadas, compartilhamento, favoritos, comparador, simulador integrado e veículos semelhantes.
- **Minha Garagem**: Área de favoritos persistida localmente no navegador (`localStorage`), sem necessidade de cadastro.
- **Comparador de Veículos**: Comparação técnica lado a lado de até 3 automóveis simultaneamente.
- **Consultor Automotivo ("Descubra seu próximo veículo")**: Fluxo interativo de 5 perguntas com recomendação inteligente do acervo ou direcionamento para busca personalizada no Google Forms.
- **Curadoria Personalizada ("Seu desejo. Nossa curadoria.") & Venda seu Veículo**: Páginas dedicadas com atendimento sob medida e integração direta ao Google Forms oficial.
- **SEO & Google Analytics 4**: Estrutura preparada com Schema.org (`AutoDealer`), OpenGraph e eventos GA4 configuráveis via variável `VITE_GA_MEASUREMENT_ID`.

> **Aviso**: Este é um projeto demonstrativo. Todos os veículos, valores, especificações e dados de contato exibidos são ilustrativos.

## Desenvolvimento e Publicação na Vercel

```bash
npm install
npm run dev
npm run build
```

O `package.json` mantém versões compatíveis entre `vite` e `esbuild` (`^0.27.3`), e o arquivo `vercel.json` garante o roteamento SPA em produção.
