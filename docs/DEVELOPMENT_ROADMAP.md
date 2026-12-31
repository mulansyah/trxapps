# TRXApps — Development Roadmap

**Version:** 1.0.0  
**Status:** Active execution plan  
**Strategy:** Foundation-first, incremental delivery, mock-first and backend-ready  
**Primary rule:** No ecommerce feature development before Phase 0 is verified as passed.

This roadmap defines the implementation sequence and release gates for TRXApps. It is a control document: work must follow the phase order, and a phase cannot be marked complete based on code presence or static inspection alone.

---

## 1. Roadmap at a glance

| Phase | Focus | Main outcome | Gate |
|---|---|---|---|
| 0 | Foundation stabilization | Existing app builds, typechecks and lints cleanly | All Phase 0 checks pass in an executable environment |
| 1 | Domain and data foundations | Stable domain contracts and deterministic mock repositories | Contract and repository tests pass |
| 2 | Product discovery | Home, catalog, brands and product detail | Product journeys and data edge cases pass |
| 3 | Cart and demo transactions | Cart, local addresses, simulated checkout and local orders | Cart/checkout/order tests and simulation boundaries pass |
| 4 | Remote catalog integration | Read-only Supabase product API adapter | Deployed API behavior and mapping verified |
| 5 | Hardening and release | Accessibility, responsiveness, regression coverage and docs | Release Definition of Done satisfied |

**Current status:** Phase 0 — not yet verified as passed.

---

## 2. Phase 0 — Foundation stabilization

**Priority:** Critical  
**Feature work:** Prohibited until exit criteria pass.

### Objectives

- Establish a reliable, runnable baseline without expanding ecommerce scope.
- Resolve broken imports, inconsistent routes and configuration errors.
- Confirm TypeScript, Vite, ESLint and Vitest configuration agree.
- Ensure the repository can be installed and validated reproducibly.

### Work packages

#### 0.1 Repository inventory

- [ ] Inspect the complete tracked file tree and current branch.
- [ ] Inspect `package.json`, lockfile, scripts and installed dependencies.
- [ ] Inspect Vite, TypeScript, ESLint and Vitest configuration.
- [ ] Trace imports from `src/main.tsx`, app bootstrap, router and layout.
- [ ] Identify missing files, unused placeholders, stale references and duplicate responsibilities.
- [ ] Compare route definitions and navigation links with current product requirements.

**Deliverable:** A concise baseline audit listing each issue, severity, affected path and proposed minimal fix.

#### 0.2 Repair the application shell

- [ ] Resolve all missing imports and referenced setup files.
- [ ] Ensure the application entry point and root component are valid.
- [ ] Ensure all configured routes resolve to existing modules.
- [ ] Remove or disable routes and navigation items that represent unsupported or fabricated data, especially Shops until a real shop source exists.
- [ ] Ensure unknown paths render the not-found page.
- [ ] Keep placeholders clearly identified; do not present them as completed features.
- [ ] Keep styling consistent with CSS Modules; avoid introducing a second styling system.

**Deliverable:** A coherent application shell with no unresolved module references.

#### 0.3 Toolchain and scripts

- [ ] Confirm the package manager and lockfile are consistent.
- [ ] Confirm Node and package-engine requirements are documented.
- [ ] Confirm the Vite build configuration.
- [ ] Confirm strict TypeScript configuration and project references.
- [ ] Confirm ESLint configuration can inspect the project.
- [ ] Confirm Vitest can load its setup file and discover tests.
- [ ] Ensure required scripts exist: `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:watch`.
- [ ] Do not add dependencies unless a real configuration requirement needs them.

**Deliverable:** Consistent project configuration and documented commands.

#### 0.4 Documentation alignment

- [ ] Add or complete the root `README.md`.
- [ ] Document prerequisites, installation, development and verification commands.
- [ ] Document currently available routes and explicitly deferred areas.
- [ ] Ensure roadmap, project structure, architecture and master prompt agree.
- [ ] State that product API integration and transaction features are not part of Phase 0.

**Deliverable:** Documentation that describes the actual foundation, not planned or assumed behavior.

#### 0.5 Verification

Run commands from a clean, reproducible checkout after dependencies are installed:

```bash
npm ci
npm run typecheck
npm run lint
npm run test
npm run build
```

If the repository intentionally does not yet contain tests, the test command must still execute successfully with a valid zero-test policy; do not silently omit test setup. If the project uses a different lockfile/package manager, use its frozen/clean-install equivalent and update this document accordingly.

Record:
- exact command;
- execution environment and Node/package-manager versions;
- exit code;
- concise output or failure summary;
- follow-up fix, if any.

### Phase 0 exit criteria — all mandatory

- [ ] Clean dependency installation succeeds.
- [ ] No unresolved imports or missing referenced configuration files remain.
- [ ] App entry point and route graph are valid.
- [ ] No unsupported Shops route/navigation is exposed.
- [ ] `npm run typecheck` passes.
- [ ] `npm run lint` passes.
- [ ] `npm run test` executes successfully.
- [ ] `npm run build` passes.
- [ ] README and project docs reflect the actual repository state.
- [ ] Results are recorded with execution evidence.

**Phase 0 is BLOCKED if any mandatory item is failing or unverified.** A GitHub commit, file creation, code review or static inspection does not count as a successful command execution. Do not start Phase 1 or ecommerce feature implementation until all exit criteria are satisfied.

---

## 3. Phase 1 — Domain and data foundations

**Prerequisite:** Phase 0 passed.

### Objectives

Establish clean domain boundaries and a mock-first data path without building full ecommerce screens.

### Scope

- Define the minimum product and variant domain models from verified product requirements and API contract.
- Define asynchronous repository interfaces.
- Implement deterministic mock fixtures and mock repository implementations.
- Add DTO-to-domain mapping boundaries only where justified by the known API contract.
- Add a small application composition root to select concrete repository implementations.
- Add focused tests for mapping, repository behavior and domain invariants.
- Keep domain code independent of React, browser APIs and transport implementation.

### Out of scope

- Full catalog, product detail, cart, checkout or order UI.
- Live API integration.
- Speculative abstractions for future features.

### Exit criteria

- [ ] Domain types express verified product and variant identity.
- [ ] Repository interfaces are implementation-independent.
- [ ] Mock repositories satisfy the same interfaces intended for remote repositories.
- [ ] Fixtures are deterministic and clearly marked as demo data.
- [ ] Composition root is the only place that selects concrete implementations.
- [ ] Focused tests pass.
- [ ] Build, typecheck and lint remain green.

---

## 4. Phase 2 — Product discovery

**Prerequisite:** Phase 1 passed.

### Objectives

Deliver the product discovery journey using mock repositories.

### Scope

- Home page with real actions and meaningful empty/loading/error states.
- Product catalog listing.
- Search, filtering and sorting based only on available data.
- Brand browsing only when actual brand values exist.
- Product detail and variant selection.
- Product image, price and availability handling.
- Not-found and unavailable-product states.

### Constraints

- Do not fabricate shops, sellers, ratings, reviews, promotions or taxonomy.
- Brand and shop remain distinct entities.
- UI components must not import mock fixtures or call `fetch` directly.
- Keep product and variant IDs stable.

### Exit criteria

- [ ] Product discovery routes work end to end.
- [ ] Search/filter/sort behavior is deterministic and tested.
- [ ] Product detail handles missing IDs and incomplete product data.
- [ ] Variant selection updates relevant product information correctly.
- [ ] Loading, empty, error and unavailable states are explicit.
- [ ] Keyboard and responsive behavior receive initial checks.
- [ ] Build, typecheck, lint and relevant tests pass.

---

## 5. Phase 3 — Cart and local demo transactions

**Prerequisite:** Phase 2 passed.

### Objectives

Implement a complete but explicitly simulated purchase journey.

### Scope

- Shared cart state using the agreed React Context + useReducer approach.
- Cart line identity based on product ID plus variant ID.
- Quantity validation and variant-aware cart operations.
- Versioned, validated local persistence.
- Local demo address management.
- Simulated checkout and payment selection.
- Local demo order creation, history and detail.

### Safety and business boundaries

- No real payment processing, order submission, shipping booking or inventory reservation.
- Never collect payment credentials.
- Keep demo/simulation status visible in the interface.
- Persist an order before clearing the cart.
- If persistence fails, preserve cart contents.
- Preserve immutable order snapshots.
- Do not decrement remote inventory.

### Exit criteria

- [ ] Cart merges only identical product/variant combinations.
- [ ] Quantity constraints are enforced.
- [ ] Invalid or malformed persisted state is handled safely.
- [ ] Address and checkout validation work.
- [ ] Duplicate checkout submission is prevented.
- [ ] Order persistence failure does not clear the cart.
- [ ] Order history/detail use stable snapshots.
- [ ] UI clearly communicates local simulation.
- [ ] Relevant unit and integration tests pass.

---

## 6. Phase 4 — Remote catalog integration

**Prerequisite:** Phase 3 passed, or a separately approved scope adjustment explicitly authorizes earlier integration.

### Objective

Replace the mock product data source with a verified, read-only Supabase catalog adapter while retaining the domain and repository contracts.

### Scope

- Implement the dedicated remote API client and product repository.
- Configure endpoint through `VITE_TRX_PRODUCTS_API_URL`.
- Validate response envelopes and DTOs at runtime.
- Map API DTOs into normalized domain entities.
- Preserve product and variant IDs.
- Handle pagination, abort/timeout, errors and refresh behavior.
- Verify actual deployed CORS, HTTP method, pagination parameters and response shape.

### Data integrity rules

- Product identity maps from `item_group_id`.
- Variant identity maps from `variants[].id`.
- Prefer a valid positive `sale_price`; otherwise use a valid positive `price`.
- A variant is purchasable only when parent availability is in stock, quantity is a valid positive integer and effective price is valid.
- Unknown availability and malformed quantity fail closed.
- Aggregate product price and quantity are display summaries only; cart/checkout decisions use the selected variant.
- Never silently fall back to mock data after a remote failure in production configuration.
- Never expose Supabase service-role keys or private credentials in the browser.

### Exit criteria

- [ ] Remote adapter conforms to the domain repository interface.
- [ ] Runtime validation rejects malformed responses safely.
- [ ] Mapping and pagination edge cases are tested.
- [ ] Deployed API behavior is verified in the target browser environment.
- [ ] Loading, failure, empty and retry behavior are explicit.
- [ ] Mock and remote implementations can be selected intentionally.
- [ ] No transaction capability is inferred from the read-only product endpoint.

---

## 7. Phase 5 — Hardening and release

**Prerequisite:** Phases 1–4 passed.

### Scope

- Regression and end-to-end coverage for agreed user journeys.
- Responsive checks across narrow and wide viewports.
- Accessibility review: semantics, keyboard, focus, labels, contrast and touch targets.
- Reduced-motion and safe-area behavior.
- Performance and asset review.
- Error handling and resilience review.
- Final README and technical documentation.
- Release notes and known limitations.

### Exit criteria

- [ ] All agreed acceptance criteria are satisfied or explicitly documented as deferred.
- [ ] Automated checks pass in CI or a reproducible environment.
- [ ] Responsive and accessibility checks are recorded.
- [ ] Live catalog behavior is verified where applicable.
- [ ] Demo transaction boundaries are clear.
- [ ] Documentation matches the shipped implementation.
- [ ] No known critical or high-severity defects remain open.

---

## 8. Change control and reporting

### Phase discipline

1. Work only on the current phase.
2. Do not pull work from a later phase forward without documenting and approving the scope change.
3. Keep each change small enough to review and verify.
4. Update relevant documentation when a decision or implementation changes.
5. Re-run affected checks after each repair; run the complete required gate before closing a phase.

### Required progress report

Every implementation update should report:

- **Phase and status:** not started / in progress / blocked / passed.
- **Changes:** files and behavior changed.
- **Checks run:** exact commands and environment.
- **Results:** pass/fail with evidence; never inferred.
- **Open issues:** remaining defects, uncertainty or external blockers.
- **Next permitted work:** only work allowed by the current phase gate.

### Status vocabulary

| Status | Meaning |
|---|---|
| Not started | No implementation work has begun |
| In progress | Work is underway; exit criteria not yet met |
| Blocked | A required dependency, environment or check prevents progress |
| Passed | Every mandatory exit criterion has been verified |
| Deferred | Explicitly out of current scope; not represented as complete |

---

## 9. Current execution decision

TRXApps is currently in **Phase 0 — Foundation stabilization**.

The next permitted work is repository audit, minimal foundation repair, configuration consistency, README alignment and execution of the Phase 0 verification commands.

**Do not implement product discovery, cart, checkout, payment, order or other ecommerce functionality until Phase 0 has passed with recorded execution evidence.**
