// Mirrors https://api.crawl4ai.com/tools/walmart-product, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    product: z.string().min(1).describe(
        "`product` is the product's URL or its Walmart item id (the " +
            "number at the end of the URL).",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Walmart Product",
        summary: "Read one Walmart product: price, rating, stock and seller.",
        description:
            "One Walmart product as one row: title, brand, price and the " +
            "price before a discount, stock, rating with its breakdown, " +
            "seller, category, specifications, images, variants, delivery " +
            "and returns, and the latest reviews. `product` is the " +
            "product's URL or its Walmart item id (the number at the end of " +
            "the URL). Prices and stock are Walmart's default store's. " +
            "About 2 to 3 s. When the page has no product, Walmart's " +
            "reviews page tells a missing product (no row) from a failed " +
            "page; a failed page goes to a second source, which answers in " +
            "about 10 s.",
        docsUrl: "https://crawl4ai.com/tools/walmart-product",
        categories: ["walmart"],
        notes: [
            "Rows carry: product_id, url, title, brand, price, " +
            "price_before, currency, unit_price, in_stock, availability, " +
            "rating, review_count, rating_breakdown, seller, fulfillment, " +
            "condition, categories, description, features, specifications, " +
            "images, videos, variants, badges, review_tags, top_reviews, " +
            "reviews, identifiers, delivery, returns, order_limit.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/walmart/product",
    request: { method: "POST", path: "/tools/walmart-product" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1400 } }),
    },
});
