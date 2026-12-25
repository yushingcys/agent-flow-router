// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Affiliate Search",
        summary:
            "Find TikTok Shop affiliate creators ranked by the sales they drive, their sales growth or their followers, filtered by market, category, sales, followers and engagement.",
        description:
            "Find TikTok Shop affiliate creators ranked by the sales they drive, their sales growth or their followers, filtered by market, category, sales, followers and engagement. Each creator comes with their sales figures and the products they promote. Charged per creator returned.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/search-affiliates",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.search_affiliates",
    request: { method: "POST", path: "/v1/run/tiktok_shop.search_affiliates" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(10),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.35 },
            label: "creators",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit, 25) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    25,
                ),
            },
        }),
    },
});
