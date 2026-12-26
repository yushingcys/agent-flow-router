import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBingBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "cloro Bing Search",
        summary:
            "Scrape a Bing search result page into structured JSON, with Bing's AI summary on request.",
        description: "Run a Bing web search as a real user in a chosen " +
            "country and get the result page as structured JSON: organic " +
            "results, ads, related searches, videos, news, local results, " +
            "People Also Ask and more, and optionally Bing's AI summary with " +
            "its sources. Up to 10 pages per request. Use it for rank " +
            "tracking on Bing. For the AI answer page use " +
            "cloro#monitor/bing/aimode.",
        docsUrl: "https://cloro.com/docs/api-reference/endpoint/monitor-bing",
        categories: ["web-search", "seo", "geo"],
        notes: [
            "Billing: 3 credits per request, plus 2 credits per page after " +
            "the first, plus 2 credits for the AI summary (aioverview).",
        ],
    },
    request: { method: "POST", path: "/monitor/bing" },
    input: {
        schema: {
            // cloro's documented default, applied at the binding (D25)
            body: zBingBody.extend({
                pages: zBingBody.shape.pages.unwrap().default(1),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base fee",
                    description: "3 base credits; includes the first page",
                    consumes: { credit: "default", amount: 3 },
                },
                extra_page: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.PAGE,
                    label: "extra pages",
                    description: "result pages after the first",
                    consumes: { credit: "default", amount: 2 },
                },
                ai_overview: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "AI summary",
                    description: "Bing's AI summary add-on (aioverview)",
                    consumes: { credit: "default", amount: 2 },
                },
            },
        },
        estimate: ({ data }) => {
            const pages = data.input.body.pages;
            const summary = data.input.body.include?.aioverview;
            return {
                counts: {
                    ...(pages > 1 ? { extra_page: pages - 1 } : {}),
                    ...(summary !== undefined && summary !== false
                        ? { ai_overview: 1 }
                        : {}),
                },
            };
        },
        evidence: ({ data }) => {
            const pages = data.input.body.pages;
            const summary = data.input.body.include?.aioverview;
            return {
                counts: {
                    ...(pages > 1 ? { extra_page: pages - 1 } : {}),
                    ...(summary !== undefined && summary !== false
                        ? { ai_overview: 1 }
                        : {}),
                },
            };
        },
    },
});
