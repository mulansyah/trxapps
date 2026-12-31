
---

# TRXApps Specification v2 — Normative Clarifications

This section is authoritative where it clarifies or supersedes earlier sections. If an earlier requirement conflicts with this section, follow this section.

## 20. Release Scope

Release 1 is a client-side ecommerce demonstration using deterministic mock repositories. The complete supported journey is: discover, search/filter, product detail, select variant, cart, checkout, confirmation, order history, and order detail.

In scope: home discovery, product search/category/sort, shop directory and detail, product variants and stock feedback, cart persistence, mock address book, shipping and payment selection, simulated order placement, order history, profile navigation, responsive UI, and accessibility.

Out of scope: real authentication, real payment processing, payment credential collection, real shipping integrations, seller/admin dashboards, chat, production backend, and server-backed promotions. Do not add these before the core journey works.

## 21. Final Route Map

Use React Router declarative mode with Vite SPA configuration. Do not mix Framework Mode route modules with a declarative SPA router.

| Route | Page | Layout |
|---|---|---|
| / | HomePage | AppShell |
| /shops | ShopsPage | AppShell |
| /shops/:shopId | ShopDetailPage | Standalone |
| /profile | ProfilePage | AppShell |
| /cart | CartPage | Standalone |
| /products/:productId | ProductDetailPage | Standalone |
| /checkout | CheckoutPage | Standalone |
| /orders | OrderHistoryPage | Standalone |
| /orders/:orderId | OrderDetailPage | Standalone |
| /addresses | AddressBookPage | Standalone |
| * | NotFoundPage | Standalone |

The added routes complete navigation promises already made by ProfilePage and ShopCard. AddressBookPage is a mock address-management experience only.

Implement AppShell as a nested layout route with Outlet. Only shell routes render bottom navigation. Define routes in one router module. Use URL search parameters for shareable search/category state where appropriate. Back navigation must have a safe fallback when no in-app history exists.

## 22. Domain Contracts and Invariants

Use stable string identifiers and ISO 8601 timestamps. All money is integer rupiah; never use floating-point arithmetic for monetary calculations.

Minimum domain entities:
- Product: id, shopId, categoryId, name, slug, description, price, images, stock, status, optional rating summary, and variants.
- ProductVariant: id, productId, label, option values (such as color/size), optional SKU, price or price adjustment, and stock.
- Shop: id, name, slug, description, image/logo, category, optional rating summary, and status.
- Category: id, name, slug, optional image and parentId.
- CartItem: lineId, productId, nullable variantId, productNameSnapshot, variantLabelSnapshot, imageUrlSnapshot, unitPriceSnapshot, quantity, and shopId.
- Address: id, recipientName, phone, addressLine, district, city, province, postalCode, and isDefault.
- ShippingMethod: id, name, description, estimatedDelivery, and cost.
- PaymentMethod: id, label, description, and type. This is a simulated selection only.
- Order: id, orderNumber, createdAt, status, immutable item snapshots, address snapshot, shipping snapshot, payment method label/type snapshot, subtotal, discountTotal, shippingCost, and grandTotal.
- Order status: pending, processing, shipped, delivered, or cancelled.

A cart line is uniquely identified by productId plus variantId. Adding the same product/variant increments quantity; a different variant creates a separate line. A product without variants always uses null variantId.

Cart and order items retain immutable purchase snapshots. At checkout, revalidate availability, selected variant, stock, and current price. If price changed, show the updated amount and require renewed user confirmation. Quantity must be a positive integer and cannot exceed available stock. Stock must never become negative.

## 23. Pricing and Checkout Rules

Centralize pricing in pure domain functions or application services. UI components must not calculate totals independently.

- Line total = validated unit price × quantity.
- Subtotal = sum of line totals.
- Discount total defaults to zero. Any demo promotion must be deterministic and implemented in one pricing service.
- Shipping cost comes from the selected mock shipping method.
- Grand total = subtotal - discount total + shipping cost.
- Format currency centrally with Intl.NumberFormat using id-ID and IDR, consistently displaying zero decimal places.

Checkout requires a valid address, available shipping method, and mock payment method. Display item totals, subtotal, discount, shipping, and grand total. Validate cart, stock, and price immediately before order creation.

Disable submission while processing and prevent duplicate orders with an idempotency key or equivalent submission guard. Persist the order before clearing the cart. Clear the cart only after successful order persistence. On failure, preserve cart and checkout selections and show a recoverable error. On success, navigate to /orders/:orderId and load the persisted order.

Never collect or store card numbers, CVV, bank credentials, payment tokens, or other sensitive payment data. No real payment request is permitted.

## 24. Persistence and State Boundaries

Use Context + useReducer for shared cart state. Keep transient UI and checkout form state local unless another route genuinely needs it.

Persist cart and mock orders using dedicated storage adapters; address book may use its own adapter. Do not access localStorage at module import time. Every persisted payload must include a schema version.

Storage reads must parse and validate data safely, migrate only explicitly supported versions, and fall back to a valid default state for malformed or unsupported data. Storage being blocked or unavailable must not crash the app. Expose hydration readiness to avoid a temporary incorrect cart count. Catch write failures while keeping in-memory interactions usable.

Never persist derived totals. Reducers must be pure; generate IDs and access storage outside reducers. Checkout state remains transient until order creation succeeds. Orders are stored independently from cart state.

## 25. Architecture and Dependency Composition

Use this dependency direction:

Pages/components → feature hooks → application services → repository interfaces → data implementations.

Domain models and pure domain rules must not import React, browser APIs, UI components, or mock data.

Define repository interfaces at the domain/application boundary and implementations in the data layer. Instantiate implementations and inject them into services in one application composition root. Feature hooks consume services through a typed application-services context or another explicit provider.

UI code must never import Mock repositories or data/mock directly. Replacing a mock repository with an API implementation must require changes only in the composition root and data implementation, not pages or components.

Services must expose expected failures explicitly using a small consistent error model: not found, validation, unavailable stock, persistence failure, and unexpected error. Avoid catch-and-ignore behavior. Do not add a state/query/form/DI library without a demonstrated need.

## 26. UX and Accessibility

The 500px width is a content-frame maximum, not a requirement to force desktop users into a device mockup. Center the app frame on wide screens and provide an intentional desktop presentation around it. On mobile, use available viewport width.

Use 100dvh with a fallback, safe-area insets, and enough bottom spacing so fixed navigation never covers content. Prefer one primary vertical scroll container per route.

Maintain a consistent ecommerce design system with clear product imagery, readable product names, price hierarchy, prominent purchase actions, predictable loading/empty/error states, cart feedback, checkout progress, and order status labels.

Require semantic landmarks and heading hierarchy, keyboard-operable controls, visible focus, accessible names for icon-only buttons, programmatic form labels/errors, adequate contrast, reduced-motion support, meaningful image alt text, and touch targets generally at least 44 × 44 CSS pixels. Never communicate status by color alone.

## 27. Search and Feature Behavior

Provide deterministic mock data covering multiple shops/categories, products with and without variants, low stock, and out-of-stock states.

Product search matches name and description case-insensitively. Category filters and sorting compose with search. Provide clear-filter and no-results states. Shop search matches name and category. Shop detail shows only products belonging to that shop. Product cards navigate to the correct detail route.

Product detail handles invalid IDs, unavailable products, variant selection, stock limits, and related products. Unavailable variants cannot be added. Profile navigation to order history and addresses must work. Order history supports empty state and links to persisted order detail.

Every primary control must perform a real, testable action. Out-of-scope features must be labelled unavailable or informational, not rendered as dead buttons.

## 28. Additional Verification Requirements

In addition to the earlier test list, verify:
- Same product + same variant merges; different variants remain separate.
- Quantity cannot exceed stock; out-of-stock items cannot be added.
- Storage handles malformed, unsupported, and unavailable data.
- Checkout revalidates changed prices and stock.
- Missing address, shipping, or payment blocks submission.
- Failed checkout preserves cart; successful checkout persists order before clearing cart.
- Duplicate submission cannot create duplicate orders.
- Order history/detail load persisted snapshots.
- Search, filters, and sorting compose correctly.
- Shop detail contains only that shop's products.
- Shell routes show bottom navigation; standalone routes do not.
- Core keyboard navigation and form error announcements work.

Add an end-to-end test for the complete happy path from home discovery to order detail. Use deterministic fixtures and no external network dependencies.

## 29. Delivery and Agent Workflow

Inspect the actual repository before coding. If it contains only this prompt, initialize the app without assuming existing source files. If files already exist, preserve useful work.

Use npm unless an existing lockfile indicates another package manager. Respect the existing package manager when present, commit a lockfile, and document the required Node.js version.

README must document prerequisites, installation, development, build, lint, typecheck, tests, route map, architecture, mock-data limitations, and the boundary between simulated and real functionality.

A phase is complete only when its code exists and relevant checks have actually run. Report actual pass/fail results; never claim tests, visual checks, accessibility checks, or builds passed unless performed.

Final delivery must report implemented routes and journeys, architecture and repository/service boundaries, changed files, commands and actual results, known limitations, and concrete next steps for future API integration. Do not begin backend integration or real authentication/payment work in Release 1.
