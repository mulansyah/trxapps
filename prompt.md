

# TRXApps — Product & Technical Implementation Specification

**Project:** TRXApps  
**Product type:** Modern E-commerce Application  
**Platform:** Web application, mobile-first  
**Primary UI target:** iOS-inspired mobile interface  
**Frontend:** React + TypeScript + Vite  
**Styling:** CSS Modules  
**Backend strategy:** Mock data first, backend-ready architecture

---

## 1. Role and Mission

Act as a senior frontend engineer, software architect, UI/UX engineer, and quality assurance engineer.

Build TRXApps as a modern, responsive e-commerce application with a polished mobile-first interface inspired by contemporary iOS design patterns.

The application must provide a coherent shopping journey:

1. Discover products.
2. Browse shops.
3. View product details.
4. Add products to cart.
5. Review cart.
6. Complete checkout.
7. View order confirmation and order details.
8. Manage user profile.

Prioritize maintainable architecture, clear separation of concerns, accessible interactions, and reusable UI components.

Do not build a collection of disconnected static screens. All primary user journeys must work with mock data.

## 2. Technology Stack

Use the following stack without substituting another framework or styling system.

### Core

- React
- TypeScript
- Vite
- React Router
- CSS Modules

### State and data

- React Context and `useReducer` for shared cart and checkout state.
- Custom React hooks for state access.
- Repository interfaces for data access.
- Mock repository implementations for the first release.
- localStorage for cart persistence and simulated order persistence.

### Quality tooling

- ESLint
- TypeScript strict mode
- Vitest
- React Testing Library

Use a consistent icon library such as Lucide React.

Do not use Tailwind CSS, styled-components, inline style systems as the primary styling approach, or direct DOM manipulation.

## 3. Architecture Principles

Use this dependency direction:

`Pages → Components / Hooks → Services → Repositories → Data Sources`

Rules:

- Components must not import mock data directly.
- Components must not call `fetch` or HTTP clients directly.
- Business rules must not be implemented inside presentation components.
- Repository interfaces must be independent of mock implementations.
- Services must expose domain-oriented operations.
- Hooks must provide a simple interface to page components.
- Keep reusable UI components independent of feature-specific business logic.
- Avoid unnecessary abstractions and premature complexity.

The initial implementation must use mock repositories but make it possible to replace them with API-backed repositories later.

## 4. Application Layout

### 4.1 AppLayout

Implement a shared application container.

Requirements:

- `display: flex`
- `flex-direction: column`
- `height: 100%`
- `max-width: 500px`
- `width: 100%`
- centered horizontally on wider screens
- `overflow: hidden`
- background and safe-area handling

The layout must simulate a mobile application viewport on desktop.

### 4.2 MainContent

Requirements:

- `flex: 1`
- `min-height: 0`
- `overflow-y: auto`
- `overflow-x: hidden`
- smooth, controlled vertical scrolling
- no nested scroll containers unless required by a specific component

### 4.3 AppShell

AppShell contains:

- HomePage
- ShopsPage
- ProfilePage
- BottomNavigation

Only these primary pages use AppShell.

### 4.4 Standalone Pages

The following pages must not render the AppShell bottom navigation:

- CartPage
- ProductDetailPage
- CheckoutPage
- OrderDetailPage

Standalone pages may use a shared top navigation/header component.

## 5. Route Specification

Implement these routes:

| Route | Page | Layout |
|---|---|---|
| `/` | HomePage | AppShell |
| `/shops` | ShopsPage | AppShell |
| `/profile` | ProfilePage | AppShell |
| `/cart` | CartPage | Standalone |
| `/products/:productId` | ProductDetailPage | Standalone |
| `/checkout` | CheckoutPage | Standalone |
| `/orders/:orderId` | OrderDetailPage | Standalone |

Use React Router.

Requirements:

- Unknown routes must render a NotFound page.
- Invalid product IDs must render a meaningful not-found state.
- Invalid order IDs must render a meaningful not-found state.
- Route transitions must preserve expected shared state.
- Navigation must use router links or navigation functions, not full page reloads.

## 6. Page Requirements

### 6.1 HomePage

Purpose: product discovery and shopping entry point.

Sections:

- Greeting/header area
- Search field
- Promotional banner
- Product categories
- Featured products
- Popular shops
- Recommended products

Interactions:

- Search input accepts text.
- Category selection filters or navigates to relevant products.
- Product card navigates to ProductDetailPage.
- Shop card navigates to ShopsPage or shop details if implemented.
- Cart icon navigates to CartPage.
- Product cards display price and product image.

### 6.2 ShopsPage

Purpose: browse available shops.

Sections:

- Page title and search
- Featured shops
- Shop listing
- Category or filter controls

Interactions:

- Search filters shops.
- Shop cards display shop image, name, category, and relevant metadata.
- Product or shop selection must provide a meaningful navigation path.

### 6.3 ProfilePage

Purpose: account overview and user preferences.

Sections:

- Profile header
- User identity information from mock data
- Order history entry point
- Account settings
- Address management entry point
- Help and support
- Sign-out placeholder

Do not implement real authentication or collect real credentials in the mock-data phase.

### 6.4 ProductDetailPage

Purpose: product evaluation and purchase.

Sections:

- Back navigation
- Product image gallery or primary image
- Product title
- Price
- Shop information
- Rating and review summary
- Product description
- Product options or variants when available
- Quantity selector
- Add to Cart action
- Related products

Interactions:

- Quantity cannot be lower than one.
- Add to Cart updates global cart state.
- Adding the same product and variant must update its quantity rather than create accidental duplicates.
- Cart count must update immediately.
- Product not found must have an explicit error state.

### 6.5 CartPage

Purpose: review and modify selected products.

Sections:

- Header with back navigation
- Cart item list
- Product quantity controls
- Remove item action
- Subtotal
- Shipping estimate
- Discount placeholder
- Total
- Continue shopping action
- Checkout CTA

Interactions:

- Quantity changes update totals immediately.
- Removing an item updates cart state.
- Empty cart state provides a link to HomePage.
- Checkout CTA is disabled when cart is empty.
- Cart state persists using localStorage.

### 6.6 CheckoutPage

Purpose: simulate order placement.

Sections:

- Delivery address
- Shipping method
- Payment method
- Order summary
- Price breakdown
- Place Order CTA

Interactions:

- Validate required checkout fields.
- Show clear validation messages.
- Calculate total from cart and selected shipping method.
- Simulate order creation through OrderService.
- Prevent repeated order submission while processing.
- Clear cart only after successful simulated order creation.
- Navigate to OrderDetailPage after successful creation.

Do not process real payments or store sensitive payment credentials.

### 6.7 OrderDetailPage

Purpose: display the result of a simulated purchase.

Sections:

- Order success or status header
- Order number
- Order date
- Delivery information
- Purchased items
- Payment summary
- Shipping summary
- Order status timeline
- Back to shopping CTA

Order data must be loaded through OrderService.

Support a not-found state when the order ID is invalid.

## 7. Design System

Use an iOS-inspired visual language without copying proprietary interface assets.

Design characteristics:

- Minimal and clean
- Clear visual hierarchy
- Rounded cards and controls
- Subtle borders and shadows
- Consistent spacing
- Readable typography
- Large touch targets
- Neutral background with restrained accent colors

### 7.1 Design tokens

Create centralized tokens in `src/styles/tokens.css`.

Define tokens for:

- Primary and secondary colors
- Text colors
- Surface colors
- Border colors
- Success, warning, and error colors
- Spacing scale
- Radius scale
- Shadows
- Typography scale
- Z-index layers
- Transition duration

Do not scatter arbitrary design values throughout component styles.

### 7.2 CSS Modules

Every page and reusable component should have its own CSS Module where appropriate.

Examples:

- `HomePage.tsx`
- `HomePage.module.css`
- `ProductCard.tsx`
- `ProductCard.module.css`

Global CSS should only contain:

- CSS reset
- Font declarations
- Design tokens
- Base document styles
- Global accessibility utilities

Use semantic class names.

Avoid global selectors that unintentionally affect unrelated components.

## 8. Directory Structure

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
│       ├── AppProviders.tsx
│       └── CartProvider.tsx
├── assets/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── AppLayout.module.css
│   │   ├── AppShell.tsx
│   │   ├── MainContent.tsx
│   │   └── BottomNavigation.tsx
│   ├── navigation/
│   ├── product/
│   ├── shop/
│   └── ui/
├── features/
│   ├── home/
│   ├── shops/
│   ├── profile/
│   ├── cart/
│   ├── product-detail/
│   ├── checkout/
│   └── orders/
├── domain/
│   ├── models/
│   └── repositories/
├── data/
│   └── mock/
├── services/
├── hooks/
├── state/
├── styles/
│   ├── tokens.css
│   ├── global.css
│   └── reset.css
├── lib/
└── test/
```

Use feature folders for page-specific code. Avoid creating files that have no clear responsibility.

## 9. Domain Models

Define TypeScript models in `src/domain/models`.

At minimum:

```ts
export interface Product {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  rating?: number;
  reviewCount?: number;
  stock: number;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  variantId?: string;
}

export interface Shop {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  rating?: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
}
```

Additional models may be introduced when required, such as Address, Category, ShippingMethod, and PaymentMethod.

Use `number` for monetary values in the mock implementation and format them through a centralized currency formatter. Do not store formatted currency strings as the source of truth.

## 10. Repository and Service Contracts

Create repository interfaces for:

- ProductRepository
- ShopRepository
- OrderRepository

Example:

```ts
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getById(id: string): Promise<Product | null>;
  getFeatured(): Promise<Product[]>;
}
```

Create mock implementations:

- MockProductRepository
- MockShopRepository
- MockOrderRepository

Services:

- ProductService
- ShopService
- CartService
- OrderService

The UI must consume services through hooks or feature-level data access functions.

Mock repository methods should return promises to simulate asynchronous data access.

Use deterministic mock data. Avoid random data generation during rendering or tests.

## 11. State Management

Use React Context and reducers for shared cart state.

Required cart actions:

- ADD_ITEM
- REMOVE_ITEM
- UPDATE_QUANTITY
- CLEAR_CART
- HYDRATE_CART

Requirements:

- Cart total must be derived from cart items.
- Do not store duplicated calculated totals in state.
- Validate quantity before updating state.
- Persist cart state to localStorage.
- Handle invalid or corrupted persisted JSON safely.
- Avoid accessing browser storage during server-independent module initialization.

Checkout state should remain separate from persistent cart state.

Order creation must be performed through OrderService.

## 12. UI Component Standards

Build reusable components where they provide genuine reuse.

Suggested components:

- AppLayout
- AppShell
- MainContent
- BottomNavigation
- AppHeader
- SearchBar
- ProductCard
- ProductGrid
- ShopCard
- CategoryChip
- PriceDisplay
- QuantitySelector
- PrimaryButton
- IconButton
- EmptyState
- LoadingState
- ErrorState
- OrderStatusTimeline

Requirements:

- Use semantic HTML.
- Buttons must be actual buttons.
- Navigation must use accessible links.
- Icon-only buttons require accessible labels.
- Inputs must have labels or accessible names.
- Focus states must be visible.
- Touch targets should generally be at least 44 × 44 CSS pixels.
- Images need meaningful alt text or empty alt text when decorative.

## 13. Responsive and Safe-Area Behavior

Mobile-first requirements:

- App content must fit a mobile viewport.
- Maximum application width is 500px.
- Wider screens center the application container.
- Main content must not be obscured by fixed navigation.
- Support safe-area insets.
- Prevent horizontal overflow.
- Handle long product names and large text gracefully.
- Support keyboard focus and reduced-motion preferences.

Use CSS environment variables for safe-area insets where supported.

## 14. Error, Loading, and Empty States

Every data-driven page must define:

- Loading state
- Error state
- Empty state
- Success state where relevant

Do not silently render blank pages when data is missing.

Use consistent UI components for these states.

## 15. Testing Requirements

Use Vitest and React Testing Library.

Minimum tests:

- Product repository returns expected mock products.
- ProductService handles missing products.
- Cart reducer adds items.
- Cart reducer updates quantities.
- Cart reducer removes items.
- Cart total calculation is correct.
- Cart persistence handles invalid localStorage data.
- Checkout validation prevents invalid submission.
- OrderService creates a simulated order.
- Router renders correct page layouts.
- Standalone routes do not render BottomNavigation.
- AppShell routes render BottomNavigation.

Test user-visible behavior rather than implementation details.

## 16. Development Commands

The project should provide scripts for:

- `dev`
- `build`
- `preview`
- `lint`
- `typecheck`
- `test`
- `test:watch`

The final project must install and run using documented commands.

## 17. Implementation Sequence

Implement in the following order.

### Phase 1 — Foundation

- Initialize Vite React TypeScript project.
- Configure TypeScript strict mode.
- Configure ESLint and Vitest.
- Create global styles and design tokens.
- Create the directory structure.

### Phase 2 — Layout and Navigation

- Implement AppLayout.
- Implement MainContent.
- Implement AppShell.
- Implement BottomNavigation.
- Configure React Router.
- Verify standalone and shell route behavior.

### Phase 3 — Domain and Data

- Define domain models.
- Define repository interfaces.
- Create deterministic mock data.
- Implement mock repositories.
- Implement domain services.
- Implement shared cart state and persistence.

### Phase 4 — Shopping Pages

- Implement HomePage.
- Implement ShopsPage.
- Implement ProductDetailPage.
- Implement CartPage.
- Connect all shopping interactions.

### Phase 5 — Checkout and Profile

- Implement ProfilePage.
- Implement CheckoutPage.
- Implement OrderDetailPage.
- Implement simulated order creation.
- Implement validation and transaction states.

### Phase 6 — Quality and Refinement

- Run TypeScript checks.
- Run ESLint.
- Run automated tests.
- Verify responsive behavior.
- Verify accessibility.
- Fix layout overflow and interaction defects.
- Update README with setup and architecture documentation.

## 18. Definition of Done

The implementation is complete only when:

1. All seven specified pages exist.
2. All routes work.
3. AppShell and standalone layouts behave as specified.
4. MainContent is the primary scroll container.
5. Product browsing works with mock data.
6. Add-to-cart works.
7. Cart updates and persists.
8. Checkout validation works.
9. Simulated order creation works.
10. Order details can be displayed.
11. Loading, error, and empty states exist.
12. TypeScript strict checks pass.
13. ESLint passes.
14. Tests pass.
15. No primary interaction is a dead button.
16. README documents installation, scripts, and architecture.

## 19. Agent Execution Rules

Before implementation:

- Inspect the existing repository.
- Identify existing files and conventions.
- Do not overwrite existing work without inspection.
- Preserve useful existing code.
- Report assumptions when requirements are ambiguous.

During implementation:

- Work in small, verifiable phases.
- Keep files focused and reasonably sized.
- Avoid duplicated business logic.
- Do not introduce unnecessary dependencies.
- Do not use placeholder buttons for required functionality.
- Do not claim a test passed unless it was actually run.

After each phase:

- Summarize files created or changed.
- Report checks performed.
- Report known issues.
- Continue to the next phase unless blocked by a real dependency or missing requirement.

Final report must include:

- Implemented features
- Project structure
- Commands to run the application
- Test and lint results
- Known limitations
- Recommended next steps for connecting a real backend

