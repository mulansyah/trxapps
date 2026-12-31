# TRXApps — Project Structure

**Status:** Target architecture  
**Stack:** React, TypeScript, Vite, React Router, CSS Modules  
**Delivery strategy:** Incremental; mock-first and backend-ready

This document defines the intended repository structure. It is a target, not a requirement to create every directory immediately. Add files when a feature or abstraction needs them; do not create empty folders or speculative layers.

## Target tree

```text
trxapps/
├── public/
│   ├── assets/
│   └── images/
├── docs/
│   ├── PRODUCT_REQUIREMENTS.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── API_CONTRACT.md
│   ├── ACCEPTANCE_CRITERIA.md
│   ├── AI_STUDIO_BUILD_GUIDE.md
│   ├── DATA_MODEL.md
│   ├── ROUTING.md
│   ├── DEVELOPMENT_ROADMAP.md
│   └── PROJECT_STRUCTURE.md
├── src/
│   ├── app/
│   │   ├── config/
│   │   ├── providers/
│   │   ├── App.tsx
│   │   └── router.tsx
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── feedback/
│   ├── features/
│   │   ├── home/
│   │   ├── catalog/
│   │   ├── brands/
│   │   ├── shops/              # Deferred until a real shop data source exists
│   │   ├── product-detail/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── profile/
│   ├── domain/
│   │   ├── entities/
│   │   ├── repositories/
│   │   └── value-objects/
│   ├── data/
│   │   ├── repositories/
│   │   ├── sources/
│   │   │   ├── mock/
│   │   │   └── remote/
│   │   ├── mappers/
│   │   └── storage/
│   ├── services/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── orders/
│   ├── state/
│   │   ├── cart/
│   │   └── app/
│   ├── hooks/
│   ├── styles/
│   ├── lib/
│   └── test/
│       ├── mocks/
│       └── fixtures/
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── prompt.md
```

## Layer responsibilities

| Layer | Responsibility | Must not do |
|---|---|---|
| `app/` | Bootstrap, routing, providers, dependency composition | Contain feature business logic |
| `components/ui/` | Reusable presentation primitives | Depend on a specific business feature |
| `components/layout/` | App frame, shell, navigation layout | Fetch business data |
| `features/` | Route pages, feature components and feature hooks | Import mock fixtures or remote clients directly |
| `domain/` | Framework-independent entities, value objects and repository contracts | Import React, browser APIs or data implementations |
| `data/` | Repository implementations, data sources, DTO mapping and persistence adapters | Own page rendering or UI state |
| `services/` | Application use cases and business workflow orchestration | Depend on concrete mock/remote implementations |
| `state/` | Shared client state such as cart state | Become a second data-access layer |
| `hooks/` | Cross-feature React hooks | Contain domain rules that belong in domain/services |
| `lib/` | Small pure helpers and formatters | Become a dumping ground for feature logic |
| `styles/` | Reset, design tokens and global styles | Replace CSS Modules for component styling |
| `test/` | Test setup, fixtures and shared mocks | Hold production modules |

## Dependency direction

```text
Feature pages/components
        ↓
Feature hooks
        ↓
Application services
        ↓
Domain repository interfaces
        ↑
Data repository implementations
        ↓
Mock or remote data sources / local storage
```

- Domain contracts are the boundary; data implementations depend on those contracts.
- Pages and components must not call `fetch`, know endpoint URLs, or import mock fixtures.
- Keep API response DTOs separate from normalized domain entities.
- Register concrete dependencies in one composition root under `app/`.
- Use asynchronous repository methods so mock and remote implementations share the same contract.

## Mock-first and backend-ready policy

1. Start with deterministic mock fixtures and a mock repository for the initial implementation.
2. Keep the repository interface stable while the UI and business flows are built.
3. Add the remote product repository only in the API integration phase, using `docs/API_CONTRACT.md`.
4. Select the implementation through the app composition root or environment-specific configuration.
5. Never silently fall back from a failed remote request to mock data in a production build.
6. Orders, checkout, shipping, payment selection and addresses remain local demo functionality until an authoritative transaction backend is specified.
7. Never fabricate shop entities. Brand and shop are different concepts; defer shop screens until a genuine shop source is available.

## Naming conventions

| Artifact | Convention | Example |
|---|---|---|
| React component/page | PascalCase | `ProductCard.tsx`, `HomePage.tsx` |
| CSS Module | Component name + suffix | `ProductCard.module.css` |
| Hook | camelCase, `use` prefix | `useCart.ts` |
| Service/class | PascalCase | `CartService.ts` |
| Interface/entity/type | PascalCase | `ProductRepository.ts`, `Product.ts` |
| Utility | camelCase | `formatCurrency.ts` |
| Mock fixture | camelCase + `.mock` | `products.mock.ts` |
| Test | Source name + `.test` | `CartService.test.ts` |

Prefer colocating feature-specific components, hooks, styles and tests inside their feature directory. Promote a component to `components/ui` only when it is genuinely reusable across unrelated features.

## Incremental implementation gates

### Phase 0 — Stabilize the existing foundation
- Resolve every missing import and referenced setup file.
- Keep the existing stack and scripts.
- Run `npm run build`, `npm run typecheck` and `npm run lint`.
- Do not begin feature expansion until these gates pass.

### Phase 1 — Establish core boundaries
- Add domain entities and repository interfaces required by the first feature.
- Add mock fixtures and mock repository implementations.
- Add a small composition root and services only where needed.
- Add tests for the domain and repository behavior.

### Phase 2 — Product discovery
- Implement home, catalog, brands (only values present in data), and product detail.
- Add loading, empty, error and not-found states.

### Phase 3 — Cart and demo transactions
- Implement variant-aware cart state and safe local persistence.
- Implement simulated checkout, address book and local demo orders.

### Phase 4 — Remote catalog integration
- Implement and verify the live read-only catalog adapter against the deployed API contract.
- Keep transaction flows simulated unless a separate transaction API is defined.

### Phase 5 — Quality and release
- Complete automated tests, accessibility and responsive checks.
- Update documentation and report evidence-based results.

## Quality gates

The repository should expose these npm scripts:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run test:watch`

A check is considered passed only after it has actually been executed successfully. A GitHub file commit or static inspection is not evidence that a build, typecheck or lint command passed.
