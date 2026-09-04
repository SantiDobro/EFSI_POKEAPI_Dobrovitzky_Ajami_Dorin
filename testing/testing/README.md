# Testing - Mini Pokédex

## 1. Instalar dependencias
Desde la raíz del proyecto:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @playwright/test
npx playwright install
```

## 2. Agregar scripts al package.json
Sumá esto a `"scripts"`:

```json
"test": "vitest run --config testing/vitest.config.js",
"test:watch": "vitest --config testing/vitest.config.js",
"test:e2e": "playwright test --config testing/playwright.config.js"
```

## 3. Estructura

```
testing/
├── unit/
│   └── PokemonCard.test.jsx         → tests unitarios del componente aislado
├── integration/
│   └── App.integration.test.jsx     → App + SearchBar + PokemonCard, con fetch mockeado
├── e2e/
│   └── search-flow.spec.js          → flujo real en el navegador, contra la pokeapi de verdad
├── setupTests.js
├── vitest.config.js
├── playwright.config.js
└── README.md
```

## 4. Correr los tests

```bash
npm run test          # unitarios + integradores (Vitest)
npm run test:watch    # modo watch
npm run dev            # en otra terminal, para los e2e
npm run test:e2e      # end-to-end (Playwright)
```
