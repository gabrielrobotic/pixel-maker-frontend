# 🎨 Pixel Maker

> Um editor de pixel art leve, direto no navegador, construído com Vue.

O **Pixel Maker** é o frontend de um editor de pixel art pensado para ser simples de abrir e gostoso de usar: você escolhe o tamanho da grade, pinta pixel a pixel, monta sua paleta e exporta a arte, sem instalar nada.

## ✨ O que vem por aí

- 🖌️ Ferramentas de desenho: lápis, borracha, balde de tinta e conta-gotas
- 🎨 Paleta de cores personalizável, com cores recentes e favoritas
- 📐 Grades em vários tamanhos, de sprites pequenos a telas maiores
- ↩️ Desfazer e refazer sem medo de errar
- 🔍 Zoom e grade guia para trabalhar nos detalhes
- 💾 Exportação da arte em PNG, com escala para não borrar os pixels

## 🛠️ Tecnologias

- [Vue](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/) para a interface
- [Vite](https://vite.dev/) para desenvolvimento e build
- [Vue Router](https://router.vuejs.org/) para as rotas
- [Pinia](https://pinia.vuejs.org/) para o estado da aplicação
- [Vitest](https://vitest.dev/) para testes unitários
- ESLint + Prettier para qualidade e formatação do código

## 🗂️ Estrutura do projeto

```text
src/
├── assets/styles/     # design tokens, reset e estilos globais
├── components/
│   ├── base/          # componentes genéricos (botões, painéis, campos)
│   └── layout/        # casca da aplicação (cabeçalho, shell)
├── router/            # rotas do Vue Router
└── views/             # telas ligadas às rotas
```

Convenções:

- **Design tokens primeiro:** cores, espaçamento, tipografia e raios vivem em
  `src/assets/styles/tokens.css` (tema escuro padrão, claro via
  `prefers-color-scheme`, regra 60/30/10). Componentes consomem tokens, sem
  cores soltas no código.
- **Base ≠ domínio:** `components/base` não conhece pixel art; componentes do
  editor nascerão em `components/editor` quando a grade chegar.
- **Pastas nascem com o primeiro arquivo:** `stores/` (Pinia), `composables/`,
  `types/` e `utils/` serão criadas quando tiverem conteúdo real, em vez de
  pastas vazias no Git.

## 🚀 Como rodar

Requer Node.js `^22.18.0` ou `>=24.12.0`.

```bash
npm install
npm run dev
```

Depois é só abrir o endereço que o Vite mostrar no terminal.

## ✅ Testes e qualidade

```bash
npm run test:unit
npm run lint
npm run format
```

## 📦 Build de produção

```bash
npm run build
```

## 🗺️ Status

🚧 Em construção, com estratégia **Frontend First**: primeiro o editor funcionando no navegador; backend, contas e demais camadas entram depois. As funcionalidades serão adicionadas em iterações pequenas e frequentes.
