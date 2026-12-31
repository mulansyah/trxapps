# TRXApps — Acceptance Criteria

**Version:** 4.0.0

## Functional acceptance

- [ ] All agreed routes resolve; unknown routes show NotFound.
- [ ] Only AppShell routes render bottom navigation.
- [ ] Product catalog is loaded through ProductRepository from the configured live endpoint.
- [ ] DTO runtime validation and mapping preserve product/variant IDs.
- [ ] Search, actual brand/product-type filters, and deterministic sorting compose.
- [ ] Product detail handles missing IDs, unavailable products, empty variants, and missing imagery.
- [ ] Variant selection updates image, price, and available quantity.
- [ ] Invalid/unavailable variants cannot be added to cart.
- [ ] Same product + same variant merges; different variants remain separate.
- [ ] Cart quantity is positive and constrained by selected variant source quantity.
- [ ] Cart persistence is versioned and malformed storage is handled safely.
- [ ] Checkout requires valid address, shipping, and simulated payment selections.
- [ ] Checkout revalidates product, variant, quantity, availability, and price.
- [ ] Changed price requires renewed confirmation.
- [ ] Duplicate submission is prevented.
- [ ] Order persistence occurs before cart clearing; persistence failure preserves cart.
- [ ] Order history/detail use immutable snapshots.
- [ ] Address create/edit/default/delete work with local demo persistence.
- [ ] All primary controls work or are explicitly labelled informational/unavailable.
- [ ] Simulation boundaries are visible; no real payment/order/shipping/inventory claim.

## API and domain tests

- [ ] Valid envelope and DTO parsing.
- [ ] Null optional fields, empty variants, invalid/missing IDs.
- [ ] Sale-price precedence and regular-price fallback.
- [ ] Invalid prices, negative/noninteger quantities, unknown availability.
- [ ] Parent availability combined with variant quantity.
- [ ] Aggregate minimum price and display quantity.
- [ ] Variant images and deduplicated gallery URLs.
- [ ] Pagination, deduplication, malformed metadata, repeated offsets, empty page with has_more true, and page failure.
- [ ] Abort/timeout/retry and refresh behavior.
- [ ] Product and variant lookup identity.
- [ ] Checkout behavior when a variant disappears, becomes unavailable, stock decreases, or price changes.

## UI, accessibility, and resilience

- [ ] Loading, error, empty, success, and unavailable states are explicit.
- [ ] No horizontal overflow at narrow and wide viewports.
- [ ] Safe-area and bottom-navigation spacing prevent content obstruction.
- [ ] Semantic landmarks and heading hierarchy.
- [ ] Keyboard-accessible controls and visible focus.
- [ ] Icon-only controls have accessible names.
- [ ] Form labels and programmatically associated error messages.
- [ ] Contrast is adequate; status is not communicated by color alone.
- [ ] Reduced-motion preference is respected.
- [ ] Images have meaningful alt text or empty alt when decorative.
- [ ] Touch targets are generally at least 44×44 CSS pixels.

## Required verification commands

Run the actual repository equivalents of:
- [ ] `npm run build`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run test`

Expected scripts also include dev, preview, and test:watch. Do not mark a check passed unless executed and observed. Record exact results.

## Release Definition of Done

Release 1 is accepted only when functional, API, accessibility, and resilience criteria above are satisfied; required automated checks have actually passed; live API behavior has been verified in the target browser environment; and README documents setup, scripts, routes, architecture, endpoint configuration, local demo persistence, and simulation limitations.

If external environment/API restrictions prevent a check, mark it blocked/unverified rather than passing it by assumption.
