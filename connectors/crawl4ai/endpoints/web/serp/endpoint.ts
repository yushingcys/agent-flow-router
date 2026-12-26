import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/serp` - 1.12 credits per Google page of 10 results fetched
 *  live, half from the cache; an AI Mode answer is 2.24. */
export const zSerpBody = z.object({
    q: z.string().min(1).max(512).describe("The search query."),
    country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country Google serves the page for. Default us.",
    ).optional(),
    location: z.string().min(1).describe(
        'A city or region for local results, e.g. "Austin, TX".',
    ).optional(),
    language: z.string().min(2).describe(
        "The language of Google's page. Default en.",
    ).optional(),
    num: z.number().int().min(10).max(100).multipleOf(10).describe(
        "How many results: 10, 20, 30 and so on up to 100. Each 10 are one " +
            "Google page and are charged as one.",
    ).optional(),
    page: z.number().int().min(1).max(30).describe(
        "Paging over num: num 20 and page 2 are results 21 to 40.",
    ).optional(),
    time: z.enum(["hour", "day", "week", "month", "year"]).describe(
        "Only results from that past period.",
    ).optional(),
    fresh: z.boolean().describe("Skip the cache and fetch live.").optional(),
    mode: z.enum(["ai"]).describe(
        "ai returns Google's AI Mode answer instead of the results page. It " +
            "takes only q, country, language and fresh.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Google Results",
        summary:
            "Google's results page as data: true ranks, ads and answer blocks, by country and city.",
        description: "Read one Google results page, or up to ten at once, as " +
            "data: organic results in Google's order with their positions, " +
            "ads, AI overview, people also ask, local pack, knowledge panel, " +
            "top stories and more, for the country, city and language you " +
            "pick. Built for rank tracking and SEO.",
        docsUrl: "https://crawl4ai.com/tools/serp",
        categories: ["web-search", "seo"],
        notes: [
            "`rows` are the organic results; each other block Google showed " +
            "is a field under `data`.",
            "In beta at Crawl4AI: fields can still change.",
        ],
    },
    endpoint: "/web/serp",
    request: { method: "POST", path: "/tools/serp" },
    input: {
        schema: {
            body: zSerpBody.extend({
                num: zSerpBody.shape.num.unwrap().default(10),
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
                        (data.input.body.mode === "ai"
                            ? 2.24
                            : 1.12 * Math.ceil(data.input.body.num / 10)),
                ),
            },
        }),
    },
});
