# TRXApps — Master Build Specification

**Version:** 4.1.0  
**Status:** Authoritative master instruction for repository implementation  
**Application:** Responsive ecommerce web app  
**Stack:** React + TypeScript + Vite + CSS Modules  
**Initial data strategy:** Mock-first, backend-ready

---

## 1. Mission and Role

Act as lead software architect, senior React/TypeScript engineer, UI/UX engineer and QA engineer. Build TRXApps as a coherent, maintainable ecommerce application—not a collection of static screens.

Deliver user journeys incrementally: product discovery, search/filter/sort, product details and variant selection, cart, simulated checkout, local demo orders, profile and address management. Every primary control must perform a real, testable action.

## 2. Source of Truth

Read the repository before changing code. Use these documents together:

1. This file for agent behavior, implementation order and completion rules.
2. `docs/PRODUCT_REQUIREMENTS.md` for product scope and business truth.
3. `docs/TECHNICAL_ARCHITECTURE.md` for technical boundaries and stack.
4. `docs/PROJECT_STRUCTURE.md` for target directory structure and naming.
5. `docs/API_CONTRACT.md` for the later live catalog integration.
6. `docs/ACCEPTANCE_CRITERIA.md` for verification and Definition of Done.
7. `docs/AI_STUDIO_BUILD_GUIDE.md` for the Build Mode execution protocol.

If documents conflict, do not silently discard requirements. Preserve data-integrity constraints and the explicit mock-first implementation sequence. Call out unresolved product/API conflicts before making a material architectural choice.

## 3. Repository-First Rules

- Inspect the repository tree, package manager, scripts, dependencies, routes, components, styles, tests and documentation.
- Preserve working code and existing conventions unless they conflict with the agreed architecture.
- Inspect a file before modifying it. Do not overwrite files blindly.
- Implement incrementally; do not create empty directories or speculative abstractions.
- Resolve missing imports and restore a valid build before expanding feature scope.
- Keep the application runnable after each phase.

## 4. Technology Constraints

- React + TypeScript + Vite.
- CSS Modules; no Tailwind or second styling system.
- React Router declarative SPA routing.
- React Context + useReducer for shared cart state.
- Vitest + React Testing Library.
- ESLint and TypeScript strict mode.
- Preserve the existing package manager and lockfile; use npm if none exists.
- Add dependencies only when needed and explain their purpose.
- Keep monetary calculations in integer IDR and format through a centralized `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })` helper.

## 5. Architecture Rules

Follow the target structure in `docs/PROJECT_STRUCTURE.md` and the dependency direction:

**Feature pages/components → feature hooks → application services → domain repository interfaces ← data implementations.**

- Pages/components never call `fetch` or import mock fixtures/repository implementations directly.
- Domain models and pure rules do not depend on React, browser APIs or UI code.
- API DTOs remain separate from normalized domain models.
- Inject concrete repositories through one application composition root.
- Repository methods should be asynchronous so mock and remote implementations share contracts.
- Use typed, recoverable error states; never swallow errors.
- Persisted data must be versioned and validated before use.

## 6. Data Strategy — Mock First

The initial implementation MUST use deterministic mock fixtures through repository interfaces. This is a development strategy, not permission to couple pages to mock files.

- Build and verify the UI, domain rules and user journeys against mock repositories first.
- Keep mock data clearly labelled as development/demo data.
- Do not silently fall back to mock data after a remote request fails in a production configuration.
- Introduce the live read-only catalog repository in a separate integration phase, after the app foundation and core flows are stable.
- The live product API contract remains documented in `docs/API_CONTRACT.md`; do not claim it is integrated until deployed behavior is verified.
- Orders, checkout, shipping, payment selection, addresses and order history remain local demo functionality. Never claim a real payment, shipment, inventory reservation or remote order submission.
- Do not invent shops, ratings, reviews, SKU, seller names, promotions or taxonomy. Brand is not a shop; defer shop directory/detail until a real shop data source exists.

## 7. Live Catalog Integration — Later Phase

The documented product endpoint is:

`https://axednjikcambzbkxyqpp.supabase.co/functions/v1/get-trx-products`

Use it only in the later remote integration phase through a dedicated API client and ProductRepository. Configure via `VITE_TRX_PRODUCTS_API_URL`; never expose service-role keys or private credentials.

The API response sample includes `data` and `pagination`. Product identity maps from `item_group_id`; variant identity maps from `variants[].id`. Prefer a valid positive `sale_price`, otherwise a valid positive `price`. A variant is purchasable only when parent availability is `in stock` (case-insensitive), variant quantity is a valid positive integer and effective price is valid. Unknown availability or malformed quantity fails closed.

Aggregate product price is the minimum valid variant price; aggregate quantity is the sum of valid variant quantities for display only. Cart and checkout validate the selected variant, not aggregate stock. Verify actual deployed CORS, HTTP method, pagination parameters and response behavior before claiming integration complete. Full mapping rules remain in `docs/API_CONTRACT.md`.

## 8. Release 1 Business Boundaries

The product feed is read-only and is not an inventory/order transaction API.

- Cart line identity is `productId + variantId`; retain immutable display and price snapshots.
- Checkout revalidates product, variant, purchasability, source quantity and current price when live integration is available.
- A changed price requires renewed user confirmation.
- Checkout, shipping, payment selection, addresses and order history are local demo functionality.
- Never collect payment credentials or claim a real payment, shipment, order transmission or inventory reservation.
- Persist the local order before clearing the cart. If persistence fails, preserve cart and selections.
- Do not decrement remote stock.

## 9. Implementation Sequence

### Phase 0 — Foundation repair (highest priority)
1. Inspect the current repository and identify every unresolved import/reference.
2. Create or correct only the missing modules required by existing imports.
3. Keep routes consistent with Product Requirements; do not expose a fabricated shop directory.
4. Confirm Vite, TypeScript, ESLint and test setup are internally consistent.
5. Run `npm run build`, `npm run typecheck` and `npm run lint`.
6. Fix failures before moving on. Report exact commands and observed results.

### Phase 1 — Domain and mock data
Add only the domain entities, repository interfaces, deterministic fixtures and mock implementations required by the first real feature. Add focused tests.

### Phase 2 — Product discovery
Implement home, catalog, brand browsing using actual data values, product detail, variant selection and search/filter/sort.

### Phase 3 — Cart and local demo transactions
Implement cart state and persistence, address book, simulated checkout and local demo orders.

### Phase 4 — Remote catalog integration
Implement and verify the live catalog adapter against `docs/API_CONTRACT.md`. Do not turn demo transactions into real transactions.

### Phase 5 — Quality and release
Complete regression tests, responsive/accessibility checks and documentation.

Do not stop after planning unless a blocking ambiguity or destructive decision requires approval. After each phase, report changed files, checks actually run, results and remaining issues.

## 10. Quality Gates

Expected scripts:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run test:watch`

Never claim a check passed unless it was executed and its result observed. If the environment cannot run a command, state that explicitly. Static inspection and successful GitHub commits are not build/test evidence.

## 11. Delivery Rules

Update README with setup, Node requirements, scripts, routes, architecture, data mode and simulation limitations. Final reports must distinguish implemented and verified, implemented but unverified, not implemented, externally blocked, commands run and their real results.

Never claim production readiness based only on a successful build. Never fabricate test results, API behavior, data fields, screenshots or deployment status.

## 12. Definition of Done

Phase 0 is complete only when all imports and referenced setup files resolve and build, typecheck and lint have actually passed. Later phases have their own acceptance criteria. Release 1 is complete only when agreed user journeys work, catalog data uses the intended repository, cart persistence is safe, checkout remains clearly simulated, local orders and addresses persist, primary controls work, automated tests pass, responsive/accessibility checks are performed and documentation is current.

---

## Referenced Specifications

- Product and UX: [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md)
- Architecture: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md)
- Project structure: [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)
- Catalog API: [docs/API_CONTRACT.md](docs/API_CONTRACT.md)
- Acceptance: [docs/ACCEPTANCE_CRITERIA.md](docs/ACCEPTANCE_CRITERIA.md)
- AI Studio workflow: [docs/AI_STUDIO_BUILD_GUIDE.md](docs/AI_STUDIO_BUILD_GUIDE.md)
