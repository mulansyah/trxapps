# TRXApps — Product Catalog API Contract

**Version:** 4.0.0  
**Endpoint:** `https://axednjikcambzbkxyqpp.supabase.co/functions/v1/get-trx-products`

## Purpose and trust boundary

This is the read-only catalog feed. Access it through a dedicated API client and ProductRepository. UI/pages must not call fetch directly. Configure using `VITE_TRX_PRODUCTS_API_URL`, defaulting to the endpoint above. The URL is public configuration, not a secret. Never expose service-role keys or private credentials in Vite variables.

The supplied sample response envelope is:

```json
{
  "data": [],
  "pagination": {
    "limit": 0,
    "offset": 0,
    "total": 0,
    "has_more": false
  }
}
```

Product group fields may include item_group_id, title, HTML description, availability, condition, link, brand, product_type, Google/Facebook category fields, custom labels, timestamps, and variants. Variant fields may include id, color, image_link, additional_image_link, size, price, sale_price, and quantity_to_sell_on_facebook.

Treat every payload as untrusted runtime input. Validate before mapping into application state. The sample does not prove deployed query parameter, CORS, or HTTP method behavior.

## Mapping

| Feed field | Normalized domain |
|---|---|
| item_group_id | Product.id |
| title | Product.name |
| description | Product.descriptionHtml / sanitized display |
| brand | Product.brand |
| product_type | Product.categoryKey |
| google_product_category | Product.externalCategoryPath |
| custom_label_0..4 | Product.labels |
| availability | Product.sourceAvailability |
| condition | Product.condition |
| link | Product.externalUrl (nullable) |
| created_at / updated_at | Product timestamps |
| variants[].id | ProductVariant.id |
| variants[].color / size | Variant options |
| variants[].image_link | Variant primary image |
| variants[].additional_image_link | Variant gallery |
| variants[].price | Variant regular price |
| variants[].sale_price | Variant sale price |
| variants[].quantity_to_sell_on_facebook | Variant source quantity |

Product identity is item_group_id; variant identity is variants[].id. Do not flatten variants into separate products or regenerate IDs.

## Price and purchasability

1. Prefer a valid positive sale_price.
2. Otherwise use a valid positive price.
3. Preserve regular and sale values separately.
4. Missing, nonnumeric, zero, or negative effective price means not purchasable; never invent a price.

A variant is purchasable only if all are true:
- Parent availability equals `in stock`, case-insensitive.
- Variant quantity is a valid positive integer.
- Effective price is valid and positive.

Unknown availability and malformed quantity fail closed. Quantity zero is out of stock. Aggregate product price is the minimum valid variant effective price. Aggregate quantity is the sum of valid variant quantities for display/filtering only. Cart and checkout validate selected variant quantity, never aggregate quantity. If no valid variant remains, product is not purchasable.

## Images and descriptions

Use first valid variant image as product-card default. Selecting a variant uses its primary image/gallery. Deduplicate gallery URLs preserving order; reject unsafe URL schemes. If no image is valid, render a designed placeholder; never fabricate URLs.

Descriptions may contain HTML. Never render raw untrusted HTML or use unsanitized dangerouslySetInnerHTML. Sanitize with a maintained HTML sanitizer and restricted tag/attribute allowlist, or render safe plain text.

## Missing data rules

The feed does not supply shop entities, rating, review count, SKU, or guaranteed taxonomy. Do not invent these. Brand is not a shop. Product type and brand filters use only actual nonblank values. Do not derive shops from brands.

## Pagination and resilience

Response metadata includes limit, offset, total, and has_more. Confirm actual deployed request parameter names and behavior before relying on limit/offset requests. Use returned metadata as the source of truth. Continue while has_more is true and advance using returned limit or documented next offset.

Protect against repeated offsets, malformed metadata, missing/invalid limit, empty page with has_more true, and runaway loops. Deduplicate by item_group_id. Avoid duplicate concurrent requests; use AbortController for cancellation and a reasonable timeout. Support retry and refresh. If refresh fails, retain previously loaded valid data where possible and show a recoverable error. Never silently switch production to mock products or convert failures into successful empty results.

## Repository boundary

ProductRepository exposes typed operations for catalog page/complete catalog retrieval, refresh, lookup by product ID, and pagination metadata where needed. Implement:
- SupabaseFunctionProductRepository — production live feed.
- MockProductRepository — deterministic tests/explicit demo only.

Keep DTOs, runtime validation, mapper, HTTP client, and repository implementation in data/infrastructure. Keep Product and ProductVariant normalized in domain.

## Checkout boundary

Before checkout, revalidate product and selected variant existence, purchasability, current source quantity, and price. A changed price requires renewed user confirmation. The endpoint is not an order/inventory transaction API: do not reserve or decrement remote stock and do not claim guaranteed inventory/order completion. Checkout remains a local simulation until an authoritative backend exists.

## Required integration verification

In the actual browser environment verify:
- CORS behavior and HTTP method.
- Actual query parameter names and pagination behavior.
- Response envelope and representative real records.
- Handling of malformed/optional fields.
- Refresh, cancellation, timeout, and retry.

If any verification cannot be performed, state exactly what remains unverified. A sample JSON or successful local mapper test does not prove live integration.
