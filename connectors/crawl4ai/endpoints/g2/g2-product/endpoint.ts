// Mirrors https://api.crawl4ai.com/tools/g2-product, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    product: z.string().min(1).describe(
        "`product` is the product's G2 slug (slack) or any G2 product URL",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "G2 Product",
        summary:
            "Read one software product on G2: rating, review count and category.",
        description:
            "One row with a software product's overview on G2: star rating, " +
            "review count, main category and all categories, pricing plans, " +
            "G2's top pros and cons, vendor and logo. `product` is the " +
            "product's G2 slug (slack) or any G2 product URL; an old slug " +
            "G2 redirects gives the current one. Two pages fetched at once, " +
            "about 2 s. Numbers come from G2's structured data only. Some " +
            "products list fewer pricing plans in that data than on the " +
            "page. When G2 gives no product page: try again (free). A " +
            "product G2 does not have: not found (free).",
        docsUrl: "https://crawl4ai.com/tools/g2-product",
        categories: ["software-reviews"],
        notes: [
            "Rows carry: slug, url, name, product_id, product_type, vendor, " +
            "vendor_url, rating, review_count, category, categories, " +
            "pricing, pros, cons, image.",
        ],
    },
    endpoint: "/g2/product",
    request: { method: "POST", path: "/tools/g2-product" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1650 } }),
    },
});
