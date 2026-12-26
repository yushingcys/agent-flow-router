// Mirrors https://api.crawl4ai.com/tools/yelp-reviews, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    business: z.string().min(1).describe(
        "`business` is the business's Yelp URL or its alias (the part " +
            "after /biz/).",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Yelp Reviews",
        summary: "Read the reviews of one Yelp business.",
        description:
            "The recommended reviews of a Yelp business, in Yelp's order, " +
            "one row per review: stars, date, text, the reviewer's name, " +
            "home town and Yelp profile, and the reactions (helpful, " +
            "thanks, love this, oh no). `business` is the business's Yelp " +
            "URL or its alias (the part after /biz/). Up to 20, from Yelp's " +
            "own review feed in about 5 s; when the feed fails, the page is " +
            "read (up to 10, about 25 s, often past a sync call's 20 s).",
        docsUrl: "https://crawl4ai.com/tools/yelp-reviews",
        categories: ["maps"],
        notes: [
            "Rows carry: review_id, business, rating, date, text, author, " +
            "reactions.",
        ],
    },
    endpoint: "/yelp/reviews",
    request: { method: "POST", path: "/tools/yelp-reviews" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1100 } }),
    },
});
