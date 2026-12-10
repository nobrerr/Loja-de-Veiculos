# Vértice Motors — Concessionária Boutique de Alto Padrão

Aplicação web moderna e responsiva para loja de veículos de alto padrão, desenvolvida em **React**, **TypeScript**, **Tailwind CSS v4** e **Vite**, com estética minimalista monocromática (preto, branco e cinza) e valores formatados em reais (BRL).

## Funcionalidades

- **Página Inicial**: Banner principal com veículo destaque, pilares de curadoria, seleção de veículos em oferta e seção institucional.
- **Catálogo de Veículos**: Filtros combinados por busca, marca, modelo dinâmico, ano, faixa de preço, filtro rápido de ofertas e ordenação.
- **Página Individual do Veículo**: Galeria interativa (vista principal, detalhes de óptica/rodas, edição P&B e planta dimensional técnica em SVG), lightbox ampliado, ficha técnica completa, lista de opcionais, agendamento de visita e simulador integrado.
- **Simulador de Financiamento**: Cálculo estimado pela Tabela Price com controle de entrada (20% a 80%), prazos de 12x a 60x, perfis de taxa e envio direto da simulação para o WhatsApp.
- **Contato e WhatsApp**: Página institucional com localização em São Paulo, formulário de contato interativo com protocolo e botão flutuante contextual de WhatsApp.

> **Nota**: Todos os veículos, valores, especificações e dados da empresa exibidos são fictícios para fins de demonstração.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## Publicação no GitHub e Vercel

1. Envie o repositório para o GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: vértice motors showroom"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/vertice-motors.git
   git push -u origin main
   ```
2. Na [Vercel](https://vercel.com), importe o repositório do GitHub:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. O arquivo `vercel.json` já está configurado com rewrites para que todas as rotas SPA (`/catalogo`, `/veiculo/...`, `/financiamento`, `/sobre`, `/contato`) funcionem diretamente ao recarregar a página.
