// Mirrors https://api.crawl4ai.com/tools/g2-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).describe(
        "`limit` is how many products, up to 100, from G2's search API " +
            "in 1 to 3 s. Default 20.",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search text (crm)",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "G2 Search",
        summary: "Search G2 for software products by name.",
        description:
            "The software products and service providers G2's search finds, " +
            "in G2's order, one row each: name, vendor, star rating, review " +
            "count, first category, short description and logo. `query` is " +
            "the search text (crm); `limit` is how many products, up to " +
            "100, from G2's search API in 1 to 3 s. A query G2 finds " +
            "nothing for gives no rows; a first G2 reply that did not come " +
            "is a free try_again, never an empty answer; a second (limit " +
            "over 50) that did not come gives the first 50 rows, marked " +
            "partial.",
        docsUrl: "https://crawl4ai.com/tools/g2-search",
        categories: ["software-reviews"],
        notes: [
            "Rows carry: slug, name, url, product_id, product_type, vendor, " +
            "rating, review_count, category, description, image.",
        ],
    },
    endpoint: "/g2/search",
    request: { method: "POST", path: "/tools/g2-search" },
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
