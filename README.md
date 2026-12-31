# TRXApps

Responsive e-commerce web application built incrementally with React, TypeScript and Vite.

## Technology

- React 18 + TypeScript
- Vite 6
- React Router
- CSS Modules
- ESLint
- Vitest + React Testing Library

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when configuring the optional product catalog endpoint. Never commit local environment files or private credentials.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | TypeScript project build and production bundle |
| `npm run preview` | Preview the production bundle |
| `npm run typecheck` | Run TypeScript project checks |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest once |
| `npm run test:watch` | Run Vitest in watch mode |

## Architecture

The target architecture and implementation sequence are documented in:

- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Project structure](docs/PROJECT_STRUCTURE.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Catalog API contract](docs/API_CONTRACT.md)
- [Acceptance criteria](docs/ACCEPTANCE_CRITERIA.md)
- [AI Studio build guide](docs/AI_STUDIO_BUILD_GUIDE.md)
- [Master build prompt](prompt.md)

Dependency direction:

```text
Feature UI
  -> feature hooks
  -> application services
  -> domain repository contracts
  <- data implementations
       -> mock / remote sources / local storage
```

Concrete repository implementations are selected at the application composition root. Feature pages must not call remote endpoints or import mock fixtures directly.

## Data and transaction boundaries

The initial implementation is mock-first. The product API is a later, read-only catalog integration. Checkout, shipping, payment selection, addresses and order history are demo/local functionality; they do not represent real transactions, payments, shipments or inventory reservations.

The shop directory is intentionally not exposed as a route until a genuine shop data source is available. Brand and shop are separate concepts.

## Quality gate

Do not expand feature scope until the foundation passes:

```bash
npm run build
npm run typecheck
npm run lint
```

Run these commands locally and record their actual output. A successful GitHub commit or static review is not evidence that the checks passed.
