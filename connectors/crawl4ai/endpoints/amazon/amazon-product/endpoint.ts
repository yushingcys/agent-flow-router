// Mirrors https://api.crawl4ai.com/tools/amazon-product, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    country: z.string().describe(
        "`country` picks the store (us, uk, de, fr, jp, in, …). Default us.",
    ).optional(),
    product: z.string().min(1).describe(
        "`product` is the 10-character ASIN or any URL of the product",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Amazon Product",
        summary:
            "Read one Amazon product page by ASIN or URL: price, rating, " +
            "stock and features.",
        description:
            "One Amazon product page: ASIN, title, price, star rating, " +
            "review count, brand, availability, the feature bullets, the " +
            "main image and the product's link. `product` is the " +
            "10-character ASIN or any URL of the product; `country` picks " +
            "the store (us, uk, de, fr, jp, in, …).",
        docsUrl: "https://crawl4ai.com/tools/amazon-product",
        categories: ["amazon"],
        notes: [
            "Rows carry: asin, title, price, rating, reviews, brand, " +
            "availability, bullets, image, url.",
        ],
    },
    endpoint: "/amazon/product",
    request: { method: "POST", path: "/tools/amazon-product" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1610 } }),
    },
});
