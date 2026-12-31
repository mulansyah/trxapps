# TRXApps — Technical Architecture

**Version:** 4.0.0

## Fixed stack

- React + TypeScript + Vite.
- CSS Modules.
- React Router declarative SPA mode.
- React Context + useReducer for shared cart state.
- Vitest + React Testing Library.
- ESLint, TypeScript strict mode.
- Existing package manager/lockfile must be preserved; npm if none exists.

Do not introduce Tailwind, a second styling system, or framework migration without explicit approval.

## Dependency direction

`Pages/components → feature hooks → application services → repository interfaces → data implementations`

Domain models and pure rules remain framework-independent. Pages/components do not call fetch, know endpoint URLs, or import mock fixtures/repository implementations. API DTOs are confined to data/infrastructure and mapped into normalized domain models.

## Suggested structure

```text
src/
  app/                 # app, router, providers, composition root
  assets/
  components/
    layout/
    navigation/
    product/
    ui/
  features/
    home/
    brands/
    profile/
    product-detail/
    cart/
    checkout/
    orders/
    addresses/
  domain/
    models/
    repositories/
    services/
  data/
    api/               # DTO schemas, HTTP client, mapper, live repository
    mock/              # deterministic test/demo fixtures only
    storage/           # versioned local persistence adapters
  styles/
  test/
```

Adapt to existing code; avoid redundant folders and empty abstractions.

## Composition and contracts

Define typed ProductRepository, OrderRepository, and AddressRepository interfaces at the domain/application boundary. Implement SupabaseFunctionProductRepository for live catalog, LocalOrderRepository and LocalAddressRepository for local demo persistence, and MockProductRepository for tests/explicit demos only.

Inject concrete implementations from one composition root. Expose services through a typed provider or explicit feature-level dependency access. Repository methods may be asynchronous.

Expected error categories: not found, validation, unavailable stock, network/API failure, persistence failure, and unexpected error. Do not swallow errors.

## Core models

- Product: stable id, name, description/safe representation, optional brand/category metadata, labels, source availability, variants, aggregate display price/quantity, purchasability.
- ProductVariant: stable id, productId, optional color/size, primary/gallery images, regular/sale/effective price, source quantity, purchasability.
- CartItem: productId, variantId (nullable only for genuinely variantless products), immutable display/price snapshots, quantity.
- Address: id, recipient, phone, address fields, default flag.
- ShippingMethod and PaymentMethod: local demo options; payment method stores no credential.
- Order: id/order number/date/status, immutable line/address/shipping/payment snapshots, subtotal, discount, shipping cost, grand total.

Order statuses (pending, processing, shipped, delivered, cancelled) are local demo states only.

## Cart state and persistence

Use Context + useReducer. Actions: ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY, CLEAR_CART, HYDRATE_CART. Reducers are pure; IDs, timestamps, and storage I/O occur outside reducers. Derive totals from line items.

Persist cart, local demo orders, and addresses through dedicated versioned adapters. Do not access localStorage at module import time. Parse and validate payloads; support only explicit migrations. Malformed/unsupported data resets safely. Storage unavailability must not crash the app; preserve in-memory interaction and surface persistence limitations. Expose hydration readiness. Catch and report write failures.

Orders persist independently. Clear cart only after successful order persistence.

## Pricing

All monetary values are integer IDR. Use integer arithmetic and a centralized formatter. Pure domain/application functions calculate line totals, subtotal, discount (zero unless deterministic demo promotion is explicitly implemented), shipping, and grand total. Do not store derived totals as source state.

## Layout and routing

Use AppShell as a nested layout route with Outlet. Only shell routes show bottom navigation. Define routes in one router module. Use router navigation/links rather than full page reloads. Back navigation has a safe fallback. Content frame max-width 500px centered on wide screens, with intentional desktop surroundings; mobile uses viewport width. Use 100dvh with fallback, safe-area insets, controlled vertical scrolling, and bottom padding so fixed navigation does not obscure content.

## Quality and runtime

Scripts should include dev, build, preview, lint, typecheck, test, and test:watch. Use Vitest and React Testing Library. Keep domain tests independent from external network. Add a deterministic end-to-end user journey using fixtures. Never claim tests/build/accessibility checks passed unless run.
