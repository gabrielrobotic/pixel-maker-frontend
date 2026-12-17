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
