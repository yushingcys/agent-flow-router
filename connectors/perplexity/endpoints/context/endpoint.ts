import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { settleOnCost } from "../../schema/cost.ts";
import { zContextBody } from "./schema/inputs.ts";

/**
 * Perplexity POST /v1/context - the content of pages the caller already has
 * URLs for. $1.00 per 1,000 URLs answered `ok` or `not_modified`; failed
 * URLs are free. `criteria` scores each page with a decision model, billed
 * as Decisions API input tokens at $0.02 per 1M
 * (https://docs.perplexity.ai/docs/getting-started/pricing, checked
 * 2026-12-25). The response's `usage.cost.total_cost` settles the bill.
 */
export default defineEndpoint({
    meta: {
        displayName: "Perplexity Context",
        summary:
            "Clean content, links and highlights for up to 50 URLs per request.",
        description: "Fetch pages you already have URLs for and get each " +
            "one's Markdown, HTML, links or query-relevant highlights with " +
            "its metadata, one result per URL in order. Accept a stored " +
            "copy, force a live fetch, or ask for the page as it was at a " +
            "past date. Optionally score every page against your own yes/no " +
            "criteria. To find pages first, use Perplexity Search.",
        docsUrl: "https://docs.perplexity.ai/api-reference/context-post",
        categories: ["web-scraping", "web-extraction"],
        notes: [
            "Billing: $0.001 per URL whose status.type is ok or " +
            "not_modified; failed URLs are free. criteria add $0.02 per 1M " +
            "scoring tokens (the page text plus your questions).",
            "A failed URL does not fail the request: check every result's " +
            "status.type.",
            "snapshot_as_of cannot be combined with max_age_seconds, " +
            "cache_only, if_modified_since, markdown.inline_links or the " +
            "html and links formats.",
        ],
    },
    request: { method: "POST", path: "/v1/context" },
    input: { schema: { body: zContextBody } },
    // the vendor's own ceiling is 120 s, and it can run slightly over
    timeouts: { requestMs: 150_000, runMs: 150_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                fetched_url: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "pages returned",
                    description: "$1.00 per 1,000 URLs returned",
                    consumes: { credit: "default", amount: 0.001 },
                },
                criteria_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "criteria scoring tokens",
                    description: "$0.02 per 1M tokens read to score criteria",
                    consumes: { credit: "default", amount: 0.00000002 },
                },
            },
        },
        /** Page length is unknown before the fetch: with criteria each page
         *  holds the decision model's 256K-token context window. */
        estimate: ({ data }) => {
            const urls = data.input.body.urls.length;
            return {
                counts: {
                    fetched_url: urls,
                    ...(data.input.body.criteria !== undefined
                        ? { criteria_token: urls * 256_000 }
                        : {}),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const tokens = utils.json.optionalNum(
                data.output,
                "$.usage.criteria.input_tokens",
            ) ?? 0;
            return {
                counts: {
                    fetched_url: utils.json.optionalNum(
                        data.output,
                        "$.usage.fetched_urls",
                    ) ?? 0,
                    ...(tokens > 0 ? { criteria_token: tokens } : {}),
                },
            };
        },
        consolidate: settleOnCost,
    },
});
