# TRXApps — Technical Architecture

**Version:** 4.1.0  
**Implementation strategy:** Incremental, mock-first and backend-ready

## Fixed stack

- React + TypeScript + Vite.
- CSS Modules.
- React Router declarative SPA mode.
- React Context + useReducer for shared cart state.
- Vitest + React Testing Library.
- ESLint and TypeScript strict mode.
- Preserve the existing package manager and lockfile; npm if none exists.

Do not introduce Tailwind, a second styling system or framework migration without explicit approval.

## Target project structure

The canonical target tree, layer responsibilities, naming conventions and phase gates are maintained in [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md). That structure is incremental: create modules when needed and avoid empty folders or speculative abstractions.

Core areas:

- `app/`: bootstrap, routing, providers and dependency composition root.
- `components/`: reusable UI primitives, layout and feedback components.
- `features/`: route-level pages, feature components and feature hooks.
- `domain/`: framework-independent entities, value objects and repository interfaces.
- `data/`: mock/remote sources, repository implementations, mappers and storage adapters.
- `services/`: application use cases and business workflow orchestration.
- `state/`: shared client state such as cart state.
- `hooks/`: reusable cross-feature React hooks.
- `lib/`: pure utility functions and formatters.
- `styles/`: reset, design tokens and global styles.
- `test/`: test setup, fixtures and shared mocks.

## Dependency direction

`Feature pages/components → feature hooks → application services → domain repository interfaces ← data implementations`

- Domain models and pure business rules remain framework-independent.
- Pages/components do not call `fetch`, know endpoint URLs or import mock fixtures/repository implementations.
- API DTOs remain in the data/infrastructure layer and map to normalized domain entities.
- Concrete implementations are registered in one composition root.
- Repository methods are asynchronous so mock and remote adapters share the same contracts.

## Mock-first data composition

Initial implementation uses deterministic mock fixtures behind repository interfaces. This keeps the UI and business flows testable without a network dependency.

- Implement a mock repository for development and tests.
- Keep mock fixtures clearly labelled; do not import them from feature pages.
- Add the live catalog adapter in a later integration phase using [API_CONTRACT.md](./API_CONTRACT.md).
- Choose implementations at the composition root/configuration boundary.
- Never silently fall back to mock data when a production remote request fails.
- Orders, addresses, checkout, shipping and payment selection remain local demo features until an authoritative transaction backend is defined.
- Do not invent shops. Brand is not a shop; shop screens remain deferred until a real shop data source exists.

## Repository contracts and data implementations

Define typed interfaces such as ProductRepository, OrderRepository and AddressRepository at the domain/application boundary. Implement mock repositories first. Later, implement the remote product repository for the read-only product feed and local repositories/adapters for demo persistence.

Expected error categories include not found, validation, unavailable stock, network/API failure, persistence failure and unexpected error. Do not swallow errors.

## Core models

- Product: stable id, name, safe description, optional actual brand/category metadata, variants, aggregate display price/quantity and purchasability.
- ProductVariant: stable id, productId, optional color/size, images, regular/sale/effective price, source quantity and purchasability.
- CartItem: productId, variantId (nullable only for genuinely variantless products), immutable display/price snapshots and quantity.
- Address: id, recipient, phone, address fields and default flag.
- ShippingMethod and PaymentMethod: local demo options; payment method stores no credential.
- Order: id/order number/date/status, immutable line/address/shipping/payment snapshots, subtotal, discount, shipping cost and grand total.

Order statuses (pending, processing, shipped, delivered, cancelled) are local demo states only.

## Cart state and persistence

Use Context + useReducer. Actions: ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY, CLEAR_CART, HYDRATE_CART. Reducers are pure; IDs, timestamps and storage I/O occur outside reducers. Derive totals from line items.

Persist cart, local demo orders and addresses through dedicated versioned adapters. Do not access localStorage at module import time. Parse and validate payloads; support only explicit migrations. Malformed/unsupported data resets safely. Storage unavailability must not crash the app; preserve in-memory interaction and surface persistence limitations. Expose hydration readiness and catch/report write failures.

Orders persist independently. Clear cart only after successful order persistence.

## Pricing

All monetary values are integer IDR. Use integer arithmetic and a centralized formatter. Pure domain/application functions calculate line totals, subtotal, discount (zero unless a deterministic demo promotion is explicitly implemented), shipping and grand total. Do not store derived totals as source state.

## Layout and routing

Use AppShell as a nested layout route with Outlet. Only shell routes show bottom navigation. Define routes in one router module and use router navigation/links rather than full page reloads. Back navigation has a safe fallback.

The content frame has max-width 500px centered on wide screens, with intentional desktop surroundings; mobile uses viewport width. Use 100dvh with fallback, safe-area insets, controlled vertical scrolling and bottom padding so fixed navigation does not obscure content.

Routes must follow Product Requirements. The shop directory/detail is deferred until a real shop source exists; do not substitute brands for shops. Use brands only when actual brand values are present in the data.

## Quality and runtime

Scripts should include dev, build, preview, lint, typecheck, test and test:watch. Use Vitest and React Testing Library. Keep domain tests independent from external network. Add deterministic journey tests using fixtures. Never claim tests/build/accessibility checks passed unless run.

## Phase 0 acceptance gate

Before feature development:
1. Resolve all missing imports and referenced setup files.
2. Verify Vite, TypeScript, ESLint and Vitest configuration.
3. Run `npm run build`, `npm run typecheck` and `npm run lint`.
4. Fix all failures and report exact command output/results.
