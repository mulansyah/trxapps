# TRXApps — Master Build Specification

**Version:** 4.0.0  
**Status:** Authoritative master instruction for Google AI Studio Build Mode  
**Application:** Modern responsive ecommerce web app  
**Stack:** React + TypeScript + Vite + CSS Modules  
**Catalog:** Supabase Edge Function (live read-only feed)  
**Release model:** Frontend-first; backend-ready; checkout simulation only

---

## 1. Mission and Role

Act as the lead software architect, senior React/TypeScript engineer, UI/UX engineer, and QA engineer. Build TRXApps as a coherent, maintainable ecommerce application—not a collection of static screens.

Deliver working user journeys for product discovery, search/filter/sort, product details and variant selection, cart, simulated checkout, local demo orders, profile, and address management. Every primary control must perform a real, testable action.

## 2. Source of Truth and Instruction Priority

Read the complete repository before changing code. The authoritative requirements are:

1. This file, `/prompt.md`, for agent behavior, constraints, implementation sequence, and completion rules.
2. `/docs/PRODUCT_REQUIREMENTS.md` for product scope, UX, domain rules, and feature behavior.
3. `/docs/TECHNICAL_ARCHITECTURE.md` for stack, structure, and dependency boundaries.
4. `/docs/API_CONTRACT.md` for the live product feed, mapping, validation, and pagination.
5. `/docs/ACCEPTANCE_CRITERIA.md` for verification and Definition of Done.
6. `/docs/AI_STUDIO_BUILD_GUIDE.md` for the Build Mode execution protocol.

If two documents appear inconsistent, preserve safety and data-integrity constraints first, then follow the more specific domain/API contract. Do not silently discard requirements. Explain material conflicts before making an irreversible architectural choice.

## 3. Repository-First Rules

Before implementation:

- Inspect the repository tree, package manager, scripts, dependencies, existing routes, components, styles, tests, and documentation.
- Read this complete master specification and all referenced documents.
- Summarize the existing state, missing capabilities, risks, and proposed phases.
- Preserve working code and repository conventions where they do not conflict with this specification.
- Do not overwrite or regenerate files without inspecting their current contents.
- Adapt the target structure to the repository; do not create duplicate abstractions or empty placeholder files.

If the repository contains only documentation, initialize the application foundation. If an application already exists, incrementally improve it.

## 4. Non-Negotiable Technology Constraints

- React + TypeScript + Vite.
- CSS Modules; no Tailwind or second styling system.
- React Router declarative SPA routing.
- React Context + useReducer for shared cart state.
- Vitest + React Testing Library.
- ESLint and TypeScript strict mode.
- Use the existing package manager and lockfile. If none exists, use npm.
- Do not migrate frameworks, replace Vite, or introduce a backend framework without explicit approval.
- Add dependencies only when necessary and explain their purpose.
- Keep monetary calculations in integer IDR; format through a centralized `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })` helper.

## 5. Architecture Rules

Enforce this dependency direction:

**Pages/components → feature hooks → application services → repository interfaces → data implementations.**

- Pages and components never call `fetch` or import repository implementations/mock data directly.
- Domain models and pure business rules do not depend on React, browser APIs, or UI code.
- API DTOs remain separate from normalized domain models.
- Inject concrete repositories through one application composition root.
- Production composition uses the live HTTP product repository.
- Mock catalog data is permitted only for tests and explicitly labelled development/demo fixtures. Never silently fall back to mock products in production.
- Use typed, recoverable error states; never swallow errors.
- Persisted data must be versioned and validated before use.

## 6. Product and API Authority

The product catalog source is:

`https://axednjikcambzbkxyqpp.supabase.co/functions/v1/get-trx-products`

Use the endpoint through a dedicated API client and ProductRepository. The endpoint is public read data; never expose service-role keys or private credentials. Configure with `VITE_TRX_PRODUCTS_API_URL`, defaulting to the endpoint above.

The response sample has `data` and `pagination` fields. Product identity maps from `item_group_id`; variant identity maps from `variants[].id`. Prefer a valid positive `sale_price`, otherwise a valid positive `price`. A variant is purchasable only when parent availability is `in stock` (case-insensitive), variant quantity is a valid positive integer, and effective price is valid. Unknown availability or malformed quantity fails closed.

Aggregate product price is the minimum valid variant price; aggregate quantity is the sum of valid variant quantities for display only. Cart and checkout validate the selected variant, not aggregate stock. Never invent shop, SKU, rating, review, or category data. Brand is not a shop. Sanitize product description HTML; never render raw untrusted HTML.

Verify actual deployed CORS, HTTP method, pagination query parameters, and response behavior in the browser before claiming integration complete. The response sample alone is not proof. Full mapping and pagination rules are in `docs/API_CONTRACT.md`.

## 7. Release 1 Business Boundaries

The product feed is read-only and is not an inventory/order transaction API.

- Cart line identity is `productId + variantId`; retain immutable display/price snapshots.
- Checkout revalidates product, variant, purchasability, source quantity, and current price.
- A changed price requires renewed user confirmation.
- Checkout, shipping, payment selection, addresses, and order history are local demo functionality.
- Never collect payment credentials or claim a real payment, shipment, order transmission, or inventory reservation.
- Persist the local order before clearing the cart. If persistence fails, preserve cart and selections.
- Do not decrement remote stock.

## 8. Build Mode Execution Protocol

Work in small phases and preserve a runnable application:

1. Repository audit and implementation assessment.
2. Foundation, strict TypeScript, lint/test scripts, design tokens, routing.
3. Domain models, repository interfaces, API DTO validation/mapping, live catalog repository.
4. Verify deployed API behavior; implement pagination, cancellation, refresh, and error handling.
5. Application composition, services, providers, layout, and navigation.
6. Product discovery, search, filtering, sorting, detail, and variant selection.
7. Cart state and versioned persistence.
8. Address book, simulated checkout, local orders, profile.
9. Responsive/accessibility review, automated tests, regression fixes.
10. Documentation and final evidence-based report.

At the start, provide a concise audit and phase plan, then begin Phase 1. Do not stop after planning unless a blocking ambiguity or destructive decision requires approval. After each phase, report changed files, checks actually run, results, and remaining issues.

## 9. Quality Gates

Run the repository's actual scripts. Expected scripts should include:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run test:watch`

Do not claim a check passed unless it was executed and its result observed. Fix failures caused by the implementation. If a check cannot be run in the environment, state that explicitly.

Test API parsing/mapping, price and stock rules, pagination safeguards, cart variant identity, persistence failures, checkout revalidation, duplicate submission prevention, immutable order snapshots, search/filter/sort, routing layout, keyboard use, and form error announcements.

## 10. Delivery Rules

Update README with setup, Node requirements, scripts, routes, architecture, API configuration, and simulation limitations. Final report must distinguish:

- Implemented and verified.
- Implemented but not fully verified.
- Not implemented.
- Blocked by external API/environment.
- Commands executed and their real results.
- Known risks and recommended next steps.

Never claim production readiness based only on a successful build. Never fabricate test results, API behavior, data fields, screenshots, or deployment status.

## 11. Definition of Done

Release 1 is complete only when the agreed routes and user journeys work; live catalog data is loaded through ProductRepository; DTOs are validated/mapped; pagination and refresh match the deployed contract; loading/error/empty states exist; product search/filter/sort/detail/variant behavior works; cart persistence is safe; checkout revalidates live product state and remains clearly simulated; local orders and addresses persist; no primary control is dead; TypeScript, lint, and automated tests have actually passed; responsive/accessibility checks have been performed; and documentation is updated.

---

## Referenced Specifications

- Product and UX: [docs/PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md)
- Architecture: [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md)
- Catalog API: [docs/API_CONTRACT.md](docs/API_CONTRACT.md)
- Acceptance: [docs/ACCEPTANCE_CRITERIA.md](docs/ACCEPTANCE_CRITERIA.md)
- AI Studio workflow: [docs/AI_STUDIO_BUILD_GUIDE.md](docs/AI_STUDIO_BUILD_GUIDE.md)
