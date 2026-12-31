# TRXApps — Product Requirements

**Version:** 4.0.0  
**Release:** 1 — responsive ecommerce demonstration

## Product vision

TRXApps is a modern, mobile-first ecommerce web experience for discovering products, selecting variants, managing a cart, and completing a clearly simulated checkout. The interface should feel polished and coherent on mobile and desktop while remaining accessible and maintainable.

## Scope

### Included

- Home/discovery with product search and product cards.
- Brand and product-type browsing using actual feed values.
- Product detail, image gallery, variant selection, price and availability.
- Cart with variant-aware line items, quantity management, persistence, and totals.
- Local demo address book.
- Mock shipping and payment-method selection.
- Simulated checkout and locally persisted demo orders.
- Order history and order detail.
- Profile navigation.
- Responsive layouts, accessibility, loading/error/empty states.

### Excluded

- Real authentication or credential collection.
- Real payment processing or payment credentials.
- Real shipping-provider integration.
- Seller/admin dashboard, chat, or seller storefronts.
- Inventory reservation, stock decrement, or authoritative order creation.
- Shop directory/detail pages until a genuine shop data source exists.
- Fabricated ratings, reviews, SKU, seller names, promotions, or taxonomy.

## Routes

| Route | Page | Layout |
|---|---|---|
| / | Home | AppShell |
| /brands | Brands (optional; actual values only) | AppShell |
| /profile | Profile | AppShell |
| /cart | Cart | Standalone |
| /products/:productId | Product detail | Standalone |
| /checkout | Checkout | Standalone |
| /orders | Order history | Standalone |
| /orders/:orderId | Order detail | Standalone |
| /addresses | Address book | Standalone |
| * | Not found | Standalone |

Only shell routes show bottom navigation. Do not implement shop routes by treating brands as shops.

## User journeys

1. **Discover:** open home, search/filter/sort products, open a product.
2. **Select:** inspect images/description, select an available variant, set quantity, add to cart.
3. **Cart:** edit quantity, remove items, inspect subtotal, proceed to checkout.
4. **Checkout:** choose a local address, mock shipping method, and simulated payment method; review totals; revalidate live catalog state; confirm local demo order.
5. **Order:** see confirmation, open order history, inspect immutable order details.
6. **Address:** create, edit, set default, select, and delete local demo addresses.
7. **Profile:** navigate to orders and address book; any sign-out placeholder is informational and must not imply authentication.

## Page behavior

### Home and discovery

Use real product feed content. Provide search across normalized product name and safe description text. Brand and product-type facets use actual nonblank values. Sorting must be deterministic and compose with search/filter. Include no-results, loading, error, and empty-catalog states. Product cards navigate to the correct product detail.

### Product detail

Show product title, imagery, valid effective price, regular/sale price where valid, available brand/category metadata, sanitized description, variant controls, quantity selector, and stock feedback. Selecting a variant updates image, gallery, price, and quantity availability. Missing/invalid IDs, unavailable products, empty variants, missing images, and malformed records must have explicit UI states.

### Cart

A cart line is identified by productId + variantId. Same product/variant merges; different variants remain separate. Store immutable product/variant labels, image, and unit-price snapshots. Quantity must be a positive integer and cannot exceed selected variant source quantity at validation. Derive totals; do not persist derived totals. Empty cart links back to discovery; checkout is disabled when empty.

### Checkout and orders

Validate address, shipping, payment selection, product/variant existence, purchasability, quantity, and current price. If price changed, display the new value and require renewed confirmation. Prevent duplicate submissions. Persist order before clearing cart. If persistence fails, preserve cart and selections. Orders store immutable snapshots and local simulated statuses only. Do not claim remote order submission, inventory reservation, payment, or fulfilment.

### Address book

Local demo addresses support create/edit/default/delete. Validate required fields and associate field errors with inputs. Clearly label local demo persistence.

## Design and interaction

Use a clean, minimal ecommerce design with readable hierarchy, product-forward imagery, consistent spacing, restrained borders/shadows, and clear actions. Establish centralized tokens for colors, surfaces, typography, spacing, radii, shadows, z-index, and motion. Mobile-first layout, centered content frame max-width 500px on wide screens, intentional desktop surroundings, safe-area insets, and no horizontal overflow.

All controls must be functional or clearly informational/disabled. Use semantic HTML, keyboard-accessible controls, visible focus, accessible names for icon buttons, labelled inputs, announced validation errors, sufficient contrast, reduced-motion support, meaningful image alt text, and touch targets generally at least 44×44 CSS pixels.

## Domain truth

The product feed does not supply shop entities, ratings, review counts, or SKU. Do not invent them. Brand is not a shop. Shipping, payment selection, address data, and orders are local demo features. The catalog endpoint is read-only and does not reserve inventory.
