// Mirrors https://api.crawl4ai.com/tools/google-maps-reviews, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(100).describe(
        "`limit` how many reviews (default 5, at most 100).",
    ).optional(),
    place: z.string().min(1).describe(
        "`place` is the place's Google Maps link, its place id (either " +
            "form Google gives) or its cid (the number in a maps?cid= link)",
    ),
    sort: z.string().describe(
        "`sort` is relevant (Google's order) or newest. Default relevant.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Google Maps Reviews",
        summary: "Read the reviews of one place on Google Maps.",
        description:
            "The reviews Google Maps shows for one place, one row per " +
            "review: stars, food, service and atmosphere scores, text, " +
            "date, the reviewer, likes, the owner's reply and the review's " +
            "own link. Up to 8 reviews come from the place's Maps data " +
            "(about 1 to 3 s); above 8, from Google Search's review list " +
            "(100 in about 10 s). `place` is the place's Google Maps link, " +
            "its place id (either form Google gives) or its cid (the number " +
            "in a maps?cid= link); `sort` is relevant (Google's order) or " +
            "newest; `limit` how many reviews (default 5, at most 100). " +
            "Past the first 5 to 8 reviews an owner reply's date is null.",
        docsUrl: "https://crawl4ai.com/tools/google-maps-reviews",
        categories: ["maps"],
        notes: [
            "Rows carry: review_id, place_id, rating, food_rating, " +
            "service_rating, atmosphere_rating, text, date, author, likes, " +
            "owner_reply, url.",
            "Cost in credits ($0.001 each): 1.5 to 2 credits; above 80 " +
            "reviews, 1.5 plus 0.5 per 10 more.",
        ],
    },
    endpoint: "/google/maps-reviews",
    request: { method: "POST", path: "/tools/google-maps-reviews" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(5),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 *
                        (data.input.body.limit > 80
                            ? 1.5 + 0.5 * Math.ceil(data.input.body.limit / 10)
                            : 2),
                ),
            },
        }),
    },
});
