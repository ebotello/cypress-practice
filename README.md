# testQA-EILYN - API Testing Framework

Framework de testing de APIs con **Cypress + Cucumber (BDD) + Page Object Model**.

## Estructura

```
cypress/
├── e2e/
│   ├── features/          # Archivos .feature (Gherkin)
│   └── step_definitions/  # Steps de Cucumber
├── support/
│   ├── api/               # Servicios API (Page Object Model)
│   ├── commands.js        # Custom commands
│   └── e2e.js
└── fixtures/              # Datos de prueba
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run cy:open      # Modo interactivo
npm run cy:run       # Modo headless
npm run cy:run:tags  # Ejecutar por tags (@smoke)
```

## Ejecución con Docker

```bash
# Ejecutar todos los tests
docker compose up cypress-run --build

# Solo tests @smoke
docker compose up cypress-smoke --build

# Solo tests @regression
docker compose up cypress-regression --build
```

## Tags disponibles

- `@smoke` - Tests de humo
- `@regression` - Tests de regresión
- `@sdd.story` - Tests vinculados a historias
