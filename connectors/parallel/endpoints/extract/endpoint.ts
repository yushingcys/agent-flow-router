import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zParallelExtractBody } from "./schema/inputs.ts";

/**
 * POST /v1/extract - pages as markdown excerpts or full content.
 *
 * BILLING: $0.001 per URL, $0.005 in `advanced` mode, counted in $0.001
 * steps. The estimate holds every requested URL; the settle counts the
 * ones that came back in `results` (failures are listed in `errors`).
 */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Extract",
        summary: "Read up to 20 URLs as LLM-ready markdown.",
        description: "Turn public web pages and PDFs, JavaScript-rendered " +
            "ones included, into markdown: excerpts focused on your " +
            "objective, and optionally the full page and its links. " +
            "`mode: 'advanced'` interacts with the page to reach content " +
            "behind clicks, forms or pagination.",
        docsUrl: "https://docs.parallel.ai/extract/extract-quickstart",
        categories: ["web-extraction", "web-scraping"],
        notes: [
            "URLs that could not be read are listed in `errors`, not " +
            "`results`, and are not charged.",
        ],
    },
    endpoint: "/extract",
    request: { method: "POST", path: "/v1/extract" },
    timeouts: { requestMs: 310_000, runMs: 320_000 },
    input: { schema: { body: zParallelExtractBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "pages",
            description: "$0.001 steps per page: 1 for fast, 5 for advanced",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: data.input.body.urls.length *
                    (data.input.body.mode === "advanced" ? 5 : 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT: utils.json.len(data.output, "$.results") *
                    (data.input.body.mode === "advanced" ? 5 : 1),
            },
        }),
    },
});
