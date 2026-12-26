// Mirrors https://api.crawl4ai.com/tools/amazon-reviews, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).describe(
        "`limit` how many (default 10, at most 100).",
    ).optional(),
    product: z.string().min(1).describe(
        "`product` is the ASIN or a product URL",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Amazon Reviews",
        summary: "Read the customer reviews of an Amazon product.",
        description:
            "Customer reviews of one product on amazon.com, newest first, " +
            "one row per review: star rating, title, text, date, country, " +
            "verified purchase. `product` is the ASIN or a product URL; " +
            "`limit` how many (default 10, at most 100). Up to 100 reviews " +
            "come in 1 to 3 s from Amazon's review widget. When it does not " +
            "answer, they come from Woot (an Amazon company; products it " +
            "sold), else from other Amazon stores and, in a job run, a " +
            "slower second source (2 to 4 minutes, billed per review).",
        docsUrl: "https://crawl4ai.com/tools/amazon-reviews",
        categories: ["amazon"],
        notes: [
            "Rows carry: review_id, asin, rating, title, text, date, " +
            "country, author, verified, helpful_votes, variant, vine.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/amazon/reviews",
    request: { method: "POST", path: "/tools/amazon-reviews" },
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
