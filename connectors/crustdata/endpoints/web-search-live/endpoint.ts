import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zWebSearchLiveBody } from "./schema/inputs.ts";

const shape = zWebSearchLiveBody.shape;

/** POST /web/search/live — real-time web, news, academic, AI, and social search. */
export default defineEndpoint({
    meta: {
        displayName: "Search Live Web",
        summary:
            "Search the live web, news, academic papers, and social sources in real time.",
        description:
            "Run a real-time web search via Crustdata (API `2025-11-01`) " +
            "across `web`, `news`, `scholar-articles`, `scholar-author`, " +
            "`ai`, and `social` sources, with optional domain (`site`), " +
            "country (`location`), and publication-timestamp filters. Pair " +
            "with `/web/enrich/live` to fetch full HTML bodies for " +
            "discovered URLs.",
        docsUrl: "https://docs.crustdata.com/docs/api/web-search",
        categories: ["web-search"],
        notes: [
            "Costs 1 credit per started 10 results returned across all requested sources (0 results cost 0 credits). Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/web/search/live",
    request: { method: "POST", path: "/web/search/live" },
    input: {
        schema: {
            body: zWebSearchLiveBody.extend({
                limit: shape.limit.unwrap().default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const sourceCount = b.sources !== undefined ? b.sources.length : 1;
            return {
                counts: {
                    CREDIT: Math.max(
                        1,
                        Math.ceil((b.limit * sourceCount) / 10),
                    ),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits) } };
            }
            const count = utils.json.optionalLen(data.output, "$.results") ?? 0;
            return {
                counts: {
                    CREDIT: count === 0 ? 0 : Math.ceil(count / 10),
                },
            };
        },
    },
});
