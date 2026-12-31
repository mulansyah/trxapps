
---

# 30. Product Catalog API Integration — Authoritative Source

This section supersedes earlier requirements that describe the product catalog as mock-only. TRXApps must load its production product catalog from the supplied Supabase Edge Function. Other supporting domains that are not provided by this API may remain deterministic mock data for Release 1.

## 30.1 Source endpoint and responsibility

Product catalog endpoint:

`https://axednjikcambzbkxyqpp.supabase.co/functions/v1/get-trx-products`

The browser application must access this endpoint through a dedicated API data adapter and a ProductRepository interface. Pages and UI components must not call fetch directly or know the endpoint URL.

Use GET unless the endpoint's deployed contract specifies otherwise. The API URL must be configurable through `VITE_TRX_PRODUCTS_API_URL`, with the supplied endpoint as the documented default. This is a public read endpoint configuration, not a secret. Never put service-role keys or private Supabase credentials in Vite environment variables.

The supplied example response establishes this envelope:

- `data`: array of product-group records.
- `pagination.limit`: page size.
- `pagination.offset`: current offset.
- `pagination.total`: total record count.
- `pagination.has_more`: whether more records are available.

Each product group includes `item_group_id`, `title`, `description`, `availability`, `condition`, `link`, `brand`, `product_type`, Google/Facebook category fields, custom labels, timestamps, and `variants`.

Each variant includes `id`, `color`, `image_link`, `additional_image_link`, `size`, `price`, `sale_price`, and `quantity_to_sell_on_facebook`.

Treat this sample as a schema example, not as a complete or permanently fixed dataset. All API payloads are untrusted runtime input and must be validated before entering application state.

## 30.2 API DTO and domain mapping

Keep API DTO types separate from normalized application domain types. Implement and unit-test a pure mapper from API DTOs to Product and ProductVariant domain models.

Mapping rules:

| API field | Domain field / behavior |
|---|---|
| item_group_id | Product.id |
| title | Product.name |
| description | Product.descriptionHtml / sanitized description presentation |
| brand | Product.brand |
| product_type | Product.categoryKey |
| google_product_category | Product.externalCategoryPath |
| custom_label_0..4 | Product.labels |
| availability | Product.sourceAvailability |
| condition | Product.condition |
| link | Product.externalUrl, nullable |
| created_at / updated_at | Product timestamps |
| variants[].id | ProductVariant.id |
| variants[].color | Variant option color |
| variants[].size | Variant option size |
| variants[].image_link | Variant primary image |
| variants[].additional_image_link | Variant gallery images |
| variants[].price | Variant regular price |
| variants[].sale_price | Variant sale price, nullable |
| variants[].quantity_to_sell_on_facebook | Variant source quantity |

Product identity is `item_group_id`; variant identity is `variants[].id`. Do not generate a new identity on each fetch.

A product group is the catalog product. Its variants are purchasable selections. A variant is the source of truth for price, images, color/size options, and available quantity. Do not flatten variants into unrelated products.

Normalize variant price as follows: use a valid positive `sale_price` when present; otherwise use valid positive `price`. Retain regular and sale prices separately so the UI can show a sale price accurately. If either price is missing, non-numeric, zero, or negative, mark the variant as not purchasable and surface a data-quality state rather than inventing a price.

Map `quantity_to_sell_on_facebook` to the source quantity field, but do not imply that this is a globally authoritative inventory reservation. A variant is purchasable only when the parent product availability is `in stock` (case-insensitive), the variant quantity is a valid positive integer, and its price is valid. If the quantity is zero, treat it as out of stock even if the parent says in stock. Unknown availability or malformed quantity must fail closed (not purchasable).

Product aggregate price is the minimum effective valid variant price. Product aggregate stock is the sum of valid variant quantities, for display/filtering only; all cart validation must use the selected variant's quantity. If no valid variant remains, the product is not purchasable.

Use the first valid variant image as the product card's default image. When a variant is selected, use its image and gallery. Deduplicate gallery URLs while preserving order. If there is no valid image, render the designed image placeholder. Never fabricate image URLs.

The API does not provide a shop identifier, shop entity, rating, review count, SKU, or guaranteed category taxonomy. Do not invent these fields. Brand and product_type may power brand/category filters, but they are not equivalent to a shop. Defer shop directory/detail routes and shop-specific claims until a genuine shop data source is specified. Product cards must not show fabricated seller names or ratings.

## 30.3 Pagination and catalog loading

The API response is paginated. The repository must support loading all available pages using the endpoint's supported limit/offset request contract. Confirm the deployed function's accepted query parameter names and behavior before relying on them; do not assume that pagination response fields alone guarantee query parameter support.

Use the returned pagination metadata as the source of truth. Continue while `has_more` is true, advancing offset by the returned page limit (or the documented next offset). Protect against repeated offsets, empty pages with has_more true, malformed metadata, and runaway loops. Deduplicate records by `item_group_id` across pages.

Support an initial loading state, refresh, empty catalog, partial page failure, and retry. Do not silently replace a failed live catalog with mock products in the user-facing application. Show a recoverable error and retain previously loaded valid catalog data when possible. A clearly labelled demo fixture may be used in tests and local development only, never as an invisible production fallback.

Avoid duplicate concurrent catalog requests. Use AbortController for cancelled/unmounted requests and a reasonable timeout. Do not cache errors as successful empty results. If caching is implemented, document cache lifetime and provide a refresh path.

## 30.4 Product repository contract

The application-facing ProductRepository must expose typed operations sufficient for:
- Fetching catalog pages or the complete catalog.
- Refreshing the catalog.
- Looking up a product by item_group_id.
- Returning normalized pagination/loading metadata where the UI needs it.

Implement:
- SupabaseFunctionProductRepository (HTTP implementation).
- MockProductRepository (deterministic test/demo implementation only).

Select the HTTP implementation in the normal application composition root. Tests may inject MockProductRepository. The feature layer must depend only on ProductRepository, never on fetch or API DTOs.

Keep API DTO schemas, runtime validation, mapper, HTTP client, and repository implementation in the data/infrastructure layer. Keep normalized Product and ProductVariant models in the domain layer. API-specific names must not leak into UI components.

## 30.5 Product behavior changes

Search, category filtering, and sorting operate on normalized API products. Use product_type and brand as available facets. Product detail routes use item_group_id. Variant selection uses variant id.

CartItem must retain both productId and variantId, plus immutable name, selected option label, image, and price snapshots. At add-to-cart time, use the selected variant's effective price and source quantity. Before checkout, refresh or revalidate the catalog and confirm that the selected variant still exists, remains purchasable, has sufficient source quantity, and has not changed price.

Because this endpoint is a product feed and not an order/inventory transaction API, local cart and checkout simulation cannot reserve inventory or guarantee stock at order completion. State this limitation in the UI/README. Do not decrement or mutate the remote feed's stock. The order flow remains a local demonstration until an authoritative order/inventory backend is provided.

Descriptions contain HTML in the sample payload. Do not render raw API HTML with `dangerouslySetInnerHTML`. Sanitize with a maintained HTML sanitizer before rendering a limited supported set of tags, or render safe plain text. Preserve readable paragraphs and lists where practical.

## 30.6 Supporting data and route scope

Keep mock addresses, shipping methods, payment method options, and locally persisted demo orders for Release 1. Make their simulated status explicit.

The supplied product API does not provide shops. Remove or defer shop directory and shop detail pages until a shop source exists. Do not derive shop entities from brand labels. If brand browsing is needed, implement it as brand filtering using actual brand values and label it as Brands, not Shops.

## 30.7 API integration tests and acceptance criteria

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

Before declaring the API integration complete, run the application against the deployed endpoint in the actual browser environment and verify CORS, HTTP method, pagination query contract, response envelope, and representative records. If the endpoint cannot be reached or CORS is not configured, report the exact limitation; do not claim successful integration based only on the sample JSON.
