# TRXApps — Product & Technical Implementation Specification

**Version:** 3.0.0  
**Status:** Authoritative implementation specification  
**Product:** Modern ecommerce web application  
**Platform:** Responsive web, mobile-first  
**Frontend:** React + TypeScript + Vite  
**Styling:** CSS Modules  
**Routing:** React Router (declarative SPA mode)  
**Catalog source:** Supabase Edge Function  
**Supporting demo data:** Deterministic local repositories  
**Primary language:** Indonesian-ready UI; use consistent localization and IDR formatting

---

## 1. Role and Mission

Act as a senior frontend engineer, software architect, UI/UX engineer, and QA engineer. Build TRXApps as a modern, responsive ecommerce application with a polished mobile-first interface inspired by contemporary iOS design patterns, without copying proprietary assets.

Deliver a coherent, functional journey:

1. Discover and search products.
2. Browse available brands/categories.
3. Inspect product details and select a variant.
4. Add, update, and remove cart items.
5. Complete a simulated checkout.
6. View order confirmation, order history, and order details.
7. Manage profile and delivery addresses.

Prioritize maintainability, clear boundaries, accessibility, resilience, and working user journeys. Do not build disconnected static screens. Every primary control must perform a real, testable action.

## 2. Release 1 Scope and Product Truth

Release 1 is a client-side ecommerce demonstration. The product catalog is loaded from the live read-only product feed defined in Section 30. Supporting domains without a supplied backend may use deterministic local mock repositories.

**In scope:** home discovery, live product catalog, search, brand/category filtering, sorting, product detail, variant selection, cart persistence, mock address book, mock shipping/payment selection, simulated order placement, order history/detail, profile navigation, responsive UI, and accessibility.

**Out of scope:** real authentication, real payment processing, collecting payment credentials, real shipping integrations, seller/admin dashboards, chat, server-backed promotions, inventory reservation, and authoritative order creation. Do not represent simulated capabilities as production services.

The product API does not provide shop entities. Shop directory/detail routes and shop-specific claims are deferred. Brand browsing may be provided using actual brand values and must be labelled “Brands”, never “Shops”. Do not create fake shops from brands.

## 3. Technology Stack and Engineering Constraints

Use this stack without substitution:

- React, TypeScript, Vite.
- React Router in declarative SPA mode.
- CSS Modules for component/page styling.
- React Context + useReducer for shared cart state.
- Custom hooks for feature-level state access.
- Vitest and React Testing Library.
- ESLint and TypeScript strict mode.
- Lucide React or another consistent icon library.

Do not use Tailwind CSS, styled-components, a second styling system, direct DOM manipulation, or unnecessary state/query/form/DI libraries. Add dependencies only when they solve a demonstrated requirement. Respect an existing package manager and lockfile; otherwise use npm and commit package-lock.json.

All monetary values are integer Indonesian rupiah. Do not use floating-point arithmetic for money. Format currency centrally with Intl.NumberFormat using id-ID and IDR, with zero fraction digits.

## 4. Architecture and Dependency Rules

Use this dependency direction:

Pages/components → feature hooks → application services → repository interfaces → data implementations.

Domain models and pure domain rules must not import React, browser APIs, UI components, or mock data.

- Pages and components must not call fetch or know endpoint URLs.
- Components must not import mock data or repository implementations directly.
- Business rules belong in domain functions/application services, not presentation components.
- Repository interfaces belong at the domain/application boundary; implementations belong in the data/infrastructure layer.
- Instantiate implementations and inject them through one application composition root.
- Feature hooks consume services through a typed application-services context or another explicit provider.
- Replacing a repository implementation must not require page/component changes.
- Keep API DTOs and API-specific field names out of UI components.
- Expose expected failures through a small consistent error model: not found, validation, unavailable stock, network/API failure, persistence failure, and unexpected error.
- Never catch and silently ignore failures.

The normal application composition root must select the live HTTP product repository. Mock product repositories are for deterministic tests and explicitly labelled development/demo fixtures only.

## 5. Application Layout and Navigation

Implement a responsive application frame with a maximum content width of 500px, centered on wider screens. This is a content-frame maximum, not a forced phone mockup: provide an intentional desktop presentation around the centered frame. On mobile, use the available viewport width.

Use a flex-column layout with a primary content region, min-height: 0, controlled vertical scrolling, and no horizontal overflow. Use 100dvh with a fallback, safe-area insets, and enough bottom spacing so fixed navigation never obscures content. Prefer one primary vertical scroll container per route.

Implement AppShell as a nested layout route with Outlet. Only shell routes render bottom navigation. Standalone routes do not. Define all routes in one router module. Use router links/navigation rather than full page reloads. Back navigation must have a safe fallback when no in-app history exists.

### Route map

| Route | Page | Layout |
|---|---|---|
| / | HomePage | AppShell |
| /brands | BrandsPage (optional; actual brand facets only) | AppShell |
| /profile | ProfilePage | AppShell |
| /cart | CartPage | Standalone |
| /products/:productId | ProductDetailPage | Standalone |
| /checkout | CheckoutPage | Standalone |
| /orders | OrderHistoryPage | Standalone |
| /orders/:orderId | OrderDetailPage | Standalone |
| /addresses | AddressBookPage | Standalone |
| * | NotFoundPage | Standalone |

Do not implement /shops or /shops/:shopId until a genuine shop data source is supplied. Use URL search parameters for shareable search/filter state where appropriate.

## 6. Page and Feature Requirements

### 6.1 HomePage

Provide a header, search field, restrained promotional/introductory area, actual brand/category facets, featured or recommended products derived from live catalog data, and product cards. Do not fabricate promotions, shop popularity, ratings, or seller information. Product cards navigate to the correct product detail route. Cart navigation must work.

### 6.2 Brands and Categories

Use actual brand and product_type values from normalized catalog data. Handle missing/blank values safely. Search and filtering must compose with sorting. Clearly distinguish brand from shop. Do not invent category taxonomy beyond values supplied by the feed.

### 6.3 ProfilePage

Provide a demo profile identity, links to order history and address management, account/help information, and a clearly labelled sign-out placeholder or informational action. Do not implement real authentication or collect credentials.

### 6.4 ProductDetailPage

Display product imagery/gallery, title, effective price, sale/regular price when valid, brand/category metadata when available, sanitized description, variant options, quantity selector, stock feedback, and related products based on available catalog facets.

- Route identity is Product.id (mapped from item_group_id).
- Variant selection uses ProductVariant.id.
- Selecting a variant updates image/gallery, price, and available quantity.
- A variant that fails purchasability rules cannot be added to cart.
- Quantity must be a positive integer and cannot exceed selected variant quantity.
- Handle missing product IDs, unavailable products, missing images, empty variants, and malformed source data explicitly.
- Never show fabricated shop, SKU, rating, or review information.

### 6.5 CartPage

Show cart lines, selected variant labels, snapshot images/prices, quantity controls, remove actions, subtotal, and checkout CTA. Quantity changes update derived totals immediately. Same product + same variant merges into one line; different variants remain separate. Empty cart links back to discovery. Checkout is disabled when cart is empty.

### 6.6 CheckoutPage

Provide address selection/management, mock shipping selection, mock payment-method selection, order summary, and price breakdown. Mark shipping and payment as simulated. Validate required selections and revalidate catalog/variant/price/quantity immediately before creating a local demo order.

If price or availability changed, show the new state and require renewed confirmation. Never reserve stock or mutate the remote feed. Disable submission while processing and prevent duplicate submissions. Persist the order before clearing the cart. On persistence failure, preserve cart and checkout selections and show a recoverable error. On success, navigate to /orders/:orderId.

Never collect or store card numbers, CVV, bank credentials, payment tokens, or other sensitive payment data. No real payment request is permitted.

### 6.7 OrderHistoryPage and OrderDetailPage

Load persisted local demo orders through OrderService. Show empty, loading, error, and not-found states. Order detail must use immutable order snapshots, including purchased items, address, shipping, payment label/type, price breakdown, order number/date, and simulated status. Do not imply that a local order has been transmitted to a seller or fulfilment service.

### 6.8 AddressBookPage

Provide create, edit, select/default, and delete operations using local demo persistence. Validate required fields and provide accessible field-level errors. Clearly label addresses as local demo data.

## 7. Design System and CSS Standards

Use a clean, minimal ecommerce visual language: clear hierarchy, strong product imagery, readable typography, rounded cards/controls, restrained shadows/borders, consistent spacing, and clear primary actions.

Create centralized tokens in src/styles/tokens.css for colors, surfaces, typography, spacing, radii, shadows, z-index, and motion. Global CSS is limited to reset, fonts, tokens, base document styles, and accessibility utilities.

Use CSS Modules for pages and reusable components where appropriate. Use semantic class names and avoid broad global selectors. Do not scatter arbitrary design values across stylesheets.

## 8. Suggested Project Structure

Adapt to the existing repository rather than creating redundant folders. Keep responsibilities clear. A suitable structure is:

src/
  app/                 # App, router, providers, composition root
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
    services/           # Pure domain/application rules where appropriate
  data/
    api/                # DTO schemas, HTTP client, mapper, API repository
    mock/               # Deterministic supporting fixtures/test repository
    storage/            # Versioned local persistence adapters
  styles/
  test/

Do not create files with no clear responsibility. Keep feature-specific components near their feature unless genuinely shared.

## 9. Domain Models and Invariants

Use stable string identifiers and ISO 8601 timestamps. Keep normalized domain models separate from API DTOs.

Minimum normalized models:

- Product: id, name, description/safe description representation, brand?, categoryKey?, externalCategoryPath?, labels, sourceAvailability, condition?, externalUrl?, timestamps?, variants, aggregate display price, aggregate display quantity, and purchasability state.
- ProductVariant: id, productId, color?, size?, primary image?, gallery images, regularPrice?, salePrice?, effectivePrice?, sourceQuantity, and purchasability state.
- CartItem: stable line identity, productId, variantId, immutable product name/selected option/image/price snapshots, and quantity.
- Address: id, recipientName, phone, addressLine, district, city, province, postalCode, isDefault.
- ShippingMethod: id, name, description, estimatedDelivery, cost.
- PaymentMethod: id, label, description, type; simulated selection only.
- Order: id, orderNumber, createdAt, status, immutable item snapshots, address snapshot, shipping snapshot, payment label/type snapshot, subtotal, discountTotal, shippingCost, and grandTotal.

Order status values: pending, processing, shipped, delivered, cancelled. These are local demo states only.

A cart line is uniquely identified by productId + variantId. Product without variants must use null variantId. Cart and order items retain immutable purchase snapshots. Quantity must be a positive integer and cannot exceed the selected variant's current source quantity at validation time. Never allow negative stock or quantity.

Do not add shopId, Shop, rating, reviewCount, SKU, or fabricated taxonomy to Product. These are not supplied by the product feed. Do not persist derived totals.

## 10. Pricing, Currency, and Checkout Invariants

Centralize calculations in pure domain functions/application services:

- Line total = validated unit price × quantity.
- Subtotal = sum of line totals.
- Discount defaults to zero; any demo promotion must be deterministic and centralized.
- Shipping cost comes from the selected mock shipping method.
- Grand total = subtotal - discount + shipping cost.

At checkout, validate address, shipping method, payment method, product existence, selected variant existence, purchasability, source quantity, and current price. If price changed, require explicit renewed confirmation. The feed is not an inventory transaction system; successful local checkout does not guarantee stock at order completion.

## 11. Repository and Service Contracts

Define typed repository interfaces for ProductRepository and OrderRepository, plus local AddressRepository where required. ProductRepository must support fetching pages or the complete catalog, refresh, lookup by product ID, and pagination metadata where needed.

Implement SupabaseFunctionProductRepository for the live catalog and MockProductRepository only for deterministic tests/demo fixtures. Supporting local repositories may include LocalOrderRepository and LocalAddressRepository.

Services should expose domain-oriented operations such as ProductService, CartService, OrderService, and AddressService. Repository methods may be asynchronous to keep boundaries consistent. Inject dependencies through the composition root.

## 12. Cart State and Persistence

Use React Context + useReducer for shared cart state. Required actions include ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY, CLEAR_CART, and HYDRATE_CART.

- Derive totals from cart lines; never store duplicated totals in reducer state.
- Keep reducers pure. Generate IDs and access storage outside reducers.
- Persist cart, local demo orders, and addresses through dedicated storage adapters.
- Every persisted payload must include a schema version.
- Do not access localStorage at module import time.
- Parse and validate persisted payloads safely; migrate only explicitly supported versions.
- Malformed/unsupported data falls back to a valid default state.
- Blocked/unavailable storage must not crash the app; keep in-memory interactions usable and surface persistence limitations where relevant.
- Expose hydration readiness to avoid a temporary incorrect cart count.
- Catch write failures without silently discarding user changes.
- Orders are stored independently from cart state. Clear cart only after order persistence succeeds.

## 13. UI Component and Accessibility Standards

Build reusable components only where they provide genuine reuse. Likely components include AppLayout, AppShell, BottomNavigation, AppHeader, SearchBar, ProductCard, ProductGrid, BrandChip, PriceDisplay, VariantSelector, QuantitySelector, PrimaryButton, IconButton, EmptyState, LoadingState, ErrorState, and OrderStatusTimeline.

Requirements:

- Use semantic HTML and correct heading hierarchy/landmarks.
- Buttons must be buttons; navigation must use links.
- Icon-only controls require accessible names.
- Inputs require labels; validation errors must be programmatically associated and announced.
- Keyboard operation and visible focus are mandatory.
- Maintain adequate contrast; never communicate status by color alone.
- Support reduced motion.
- Images need meaningful alt text, or empty alt for decorative imagery.
- Touch targets should generally be at least 44 × 44 CSS pixels.
- Loading, error, empty, success, and unavailable states must be explicit and consistent.

## 14. Responsive and Safe-Area Behavior

Mobile-first, no horizontal overflow, safe-area support, resilient long text, and layouts that work at narrow and wide viewports. Ensure fixed navigation does not cover content. Use CSS environment variables for safe-area insets where supported. Test mobile and desktop breakpoints rather than relying on a single screenshot size.

## 15. Search, Filtering, and Feature Behavior

Search normalized product name and safe description text case-insensitively. Brand and category filters use actual normalized values. Sorting options must be deterministic and compose with search/filter. Provide clear-filter and no-results states. Do not create facets from missing data.

Product detail handles invalid IDs, unavailable products, variant selection, stock limits, and related products. Profile navigation to order history and addresses must work. Order history/detail load persisted snapshots. Every primary control performs a real testable action; out-of-scope actions are labelled informational/unavailable rather than rendered as dead buttons.

## 16. Loading, Error, Empty, and Resilience States

Every data-driven page must define loading, error, empty, and success states where relevant. Do not silently render blank pages or convert API failures into successful empty results. For catalog refresh failure, retain previously loaded valid catalog data when possible and offer retry. Never silently fall back to mock products in production.

## 17. Testing and Verification

Use Vitest and React Testing Library. Test user-visible behavior and pure domain logic rather than implementation details. Add an end-to-end happy-path test from discovery through local order detail, using deterministic fixtures and no external network dependency.

Minimum coverage:

- DTO parsing, runtime validation, and API-to-domain mapping.
- Sale-price precedence and regular-price fallback.
- Invalid/missing IDs, optional null fields, empty variants, malformed prices, unknown availability, and invalid quantities.
- Parent availability combined with variant-level quantity.
- Aggregate minimum price and aggregate display quantity.
- Variant image selection and gallery URL deduplication.
- Product lookup by item_group_id and variant lookup by variant id.
- Pagination, deduplication, malformed metadata, repeated offsets, empty page with has_more true, and page failure.
- Abort/timeout, retry, and refresh behavior.
- Same product + same variant merges; different variants remain separate.
- Quantity cannot exceed selected variant quantity; unavailable variants cannot be added.
- Storage malformed/unsupported/unavailable behavior and schema handling.
- Checkout revalidates variant, stock, and changed prices.
- Missing address/shipping/payment blocks submission.
- Failed order persistence preserves cart; successful persistence precedes cart clearing.
- Duplicate submission cannot create duplicate local orders.
- Order history/detail render immutable snapshots.
- Search, filtering, sorting compose correctly.
- Shell routes show bottom navigation; standalone routes do not.
- Keyboard navigation and form error announcements work.

Scripts must include dev, build, preview, lint, typecheck, test, and test:watch.

## 18. Implementation Sequence

Work in small, verifiable phases:

1. Inspect repository, package manager, existing conventions, and current implementation.
2. Establish/repair Vite React TypeScript foundation, strict mode, lint, test, and design tokens.
3. Implement domain models, repository contracts, API DTO validation/mapping, and catalog repository.
4. Verify the deployed API contract in the browser environment; implement pagination, cancellation, error handling, and refresh.
5. Implement composition root, services, app providers, routing, layout, and navigation.
6. Implement product discovery, brand/category filters, product detail, and variant selection.
7. Implement cart state/persistence and checkout revalidation.
8. Implement address book, simulated checkout, local order persistence/history/detail, and profile.
9. Run unit, integration, and end-to-end tests; verify responsive behavior and accessibility; fix defects.
10. Update README and provide an evidence-based final report.

Do not skip verification gates or claim a phase is complete when its relevant checks have not run.

## 19. Definition of Done

Release 1 is complete only when:

1. All routes in the final route map work.
2. Catalog is loaded from the configured live API through ProductRepository.
3. API DTOs are validated and mapped into normalized domain models.
4. Pagination and refresh work according to the deployed endpoint contract.
5. Loading/error/empty states are implemented.
6. Product search, filtering, sorting, detail, and variant selection work.
7. Cart updates correctly and persists safely.
8. Checkout revalidates catalog/variant/price and clearly identifies its simulated nature.
9. Local order creation/history/detail work and preserve immutable snapshots.
10. Address management works with local demo persistence.
11. No primary interaction is a dead button.
12. TypeScript strict checks, lint, and automated tests have actually passed.
13. Responsive and accessibility checks have actually been performed.
14. README documents setup, scripts, routes, architecture, API configuration, and simulation boundaries.

## 20. Delivery and Agent Execution Rules

Before coding, inspect the actual repository. Preserve useful existing work. If the repository contains only documentation, initialize the application without assuming source files exist. Do not overwrite files without inspection.

README must document prerequisites and Node.js version, installation, development, build, lint, typecheck, tests, route map, architecture, API endpoint configuration, live catalog behavior, mock supporting data, and simulated checkout/order limitations.

After each phase, report files changed, checks actually run, actual pass/fail results, and known issues. Final delivery must report implemented routes/journeys, architecture/repository boundaries, changed files, commands and results, API verification status, known limitations, and next steps. Never claim tests, visual checks, accessibility checks, or builds passed unless they were performed.

---

## 30. Product Catalog API Integration — Authoritative Source

This section defines the production catalog source and supersedes any earlier statement that product data is mock-only. Supporting domains not supplied by this API may remain deterministic local demo data.

### 30.1 Endpoint and security

Catalog endpoint:

https://axednjikcambzbkxyqpp.supabase.co/functions/v1/get-trx-products

The browser application accesses this endpoint through a dedicated API adapter and ProductRepository. Pages and UI components must not call fetch directly or know the endpoint URL.

Use GET unless the deployed function contract specifies otherwise. Configure the URL through VITE_TRX_PRODUCTS_API_URL, with the endpoint above as the documented default. This is a public read endpoint configuration, not a secret. Never expose Supabase service-role keys or private credentials in Vite environment variables.

The supplied sample establishes this response envelope:

- data: array of product-group records.
- pagination.limit: page size.
- pagination.offset: current offset.
- pagination.total: total record count.
- pagination.has_more: whether more records are available.

Each product group may include item_group_id, title, description (HTML), availability, condition, link, brand, product_type, Google/Facebook category fields, custom labels, timestamps, and variants.

Each variant may include id, color, image_link, additional_image_link, size, price, sale_price, and quantity_to_sell_on_facebook.

Treat the sample as a schema example, not a complete or permanently fixed dataset. API payloads are untrusted runtime input and must be validated before entering application state.

### 30.2 DTO mapping and product invariants

Keep API DTO types separate from normalized application domain types. Implement and unit-test a pure mapper from API DTOs to Product and ProductVariant.

| API field | Domain mapping |
|---|---|
| item_group_id | Product.id |
| title | Product.name |
| description | Product.descriptionHtml / sanitized presentation |
| brand | Product.brand |
| product_type | Product.categoryKey |
| google_product_category | Product.externalCategoryPath |
| custom_label_0..4 | Product.labels |
| availability | Product.sourceAvailability |
| condition | Product.condition |
| link | Product.externalUrl, nullable |
| created_at / updated_at | Product timestamps |
| variants[].id | ProductVariant.id |
| variants[].color | Variant color option |
| variants[].size | Variant size option |
| variants[].image_link | Variant primary image |
| variants[].additional_image_link | Variant gallery images |
| variants[].price | Variant regular price |
| variants[].sale_price | Variant sale price, nullable |
| variants[].quantity_to_sell_on_facebook | Variant source quantity |

Product identity is item_group_id; variant identity is variants[].id. Do not generate new identities on each fetch. A product group is the catalog product; its variants are purchasable selections. Do not flatten variants into unrelated products.

Price rules:

- Use a valid positive sale_price when present.
- Otherwise use a valid positive price.
- Retain regular and sale prices separately for accurate presentation.
- If effective price is missing, non-numeric, zero, or negative, mark the variant not purchasable and surface a data-quality state. Never invent a price.

Stock rules:

- Map quantity_to_sell_on_facebook to source quantity.
- A variant is purchasable only when parent availability is "in stock" (case-insensitive), variant quantity is a valid positive integer, and effective price is valid.
- Quantity zero means out of stock even if parent availability says in stock.
- Unknown availability or malformed quantity must fail closed.
- Do not imply this feed quantity is a globally authoritative inventory reservation.
- Product aggregate price is the minimum effective valid variant price.
- Product aggregate quantity is the sum of valid variant quantities for display/filtering only.
- All cart validation uses the selected variant quantity.
- If no valid variant remains, product is not purchasable.

Image rules:

- Use the first valid variant image as the product card default image.
- When a variant is selected, use its primary image and gallery.
- Deduplicate gallery URLs while preserving order.
- Validate supported URL schemes and reject unsafe values.
- If no valid image exists, render a designed placeholder. Never fabricate image URLs.

The API does not provide shop identifier/entity, rating, review count, SKU, or guaranteed category taxonomy. Do not invent these fields. Brand and product_type may power brand/category filters, but are not equivalent to a shop. Product cards must not show fabricated seller names or ratings.

### 30.3 Pagination, loading, and refresh

The API is paginated. The repository must support loading all available pages using the endpoint's supported limit/offset request contract. Confirm the deployed function's accepted query parameter names and behavior before relying on them; response metadata alone does not prove query parameter support.

Use returned pagination metadata as source of truth. Continue while has_more is true, advancing by returned page limit or documented next offset. Protect against repeated offsets, empty pages with has_more true, malformed metadata, missing/invalid limit, and runaway loops. Deduplicate records by item_group_id across pages.

Support initial loading, refresh, empty catalog, partial page failure, and retry. Do not silently replace failed live catalog with mock products in the user-facing application. Show a recoverable error and retain previously loaded valid catalog data when possible. Demo fixtures may be used in tests and explicitly labelled local development only, never as an invisible production fallback.

Avoid duplicate concurrent requests. Use AbortController for cancelled/unmounted requests and a reasonable timeout. Do not cache errors as successful empty results. If caching is implemented, document cache lifetime and provide a refresh path.

### 30.4 Product repository implementation

ProductRepository must expose typed operations sufficient for:

- Fetching catalog pages or the complete catalog.
- Refreshing the catalog.
- Looking up a product by item_group_id.
- Returning normalized pagination/loading metadata where required.

Implement:

- SupabaseFunctionProductRepository: normal HTTP implementation selected by the production composition root.
- MockProductRepository: deterministic test/demo implementation only.

Keep DTO schemas, runtime validation, mapper, HTTP client, and repository implementation in the data/infrastructure layer. Keep normalized Product and ProductVariant in the domain layer. API-specific field names must not leak into UI components.

### 30.5 Cart and checkout behavior with live feed

CartItem retains both productId and variantId, plus immutable name, selected option label, image, and price snapshots. At add-to-cart time, use selected variant effective price and source quantity.

Before checkout, refresh or revalidate the catalog and confirm that selected product and variant still exist, remain purchasable, have sufficient source quantity, and have not changed price. If price changed, show the updated amount and require renewed user confirmation.

This endpoint is a product feed, not an order/inventory transaction API. Local cart and checkout simulation cannot reserve inventory or guarantee stock at order completion. State this limitation in UI and README. Do not decrement or mutate remote feed stock. Order flow remains a local demonstration until an authoritative order/inventory backend is provided.

Descriptions contain HTML in the sample payload. Never render raw API HTML using dangerouslySetInnerHTML. Sanitize using a maintained HTML sanitizer before rendering a limited supported tag set, or render safe plain text. Preserve readable paragraphs and lists where practical.

### 30.6 Supporting data and route scope

Keep mock addresses, shipping methods, payment method options, and locally persisted demo orders for Release 1. Their simulated status must be explicit.

The supplied product API does not provide shops. Defer shop directory/detail pages until a genuine shop source exists. Do not derive shop entities from brand labels. If brand browsing is needed, implement it as brand filtering using actual brand values and label it Brands, not Shops.

### 30.7 API integration tests and acceptance criteria

Add tests for:

- Valid response envelope and DTO parsing.
- Null optional fields and empty variant arrays.
- Invalid/missing IDs, malformed prices, negative/non-integer quantities, and unknown availability.
- Sale price precedence and regular-price fallback.
- Parent availability combined with variant quantity.
- Variant-specific images and deduplicated galleries.
- Product aggregate minimum price and aggregate quantity.
- Pagination across multiple pages and deduplication by item_group_id.
- has_more false, malformed metadata, repeated offset, empty page with has_more true, and page request failure.
- Abort/timeout behavior and retry.
- Product lookup by item_group_id and variant lookup by variant id.
- Catalog refresh and checkout revalidation when a variant disappears, goes out of stock, or changes price.

Before declaring API integration complete, run the application against the deployed endpoint in the actual browser environment and verify CORS, HTTP method, pagination query contract, response envelope, and representative records. If endpoint access or CORS fails, report the exact limitation. Do not claim successful integration based only on the sample JSON.
