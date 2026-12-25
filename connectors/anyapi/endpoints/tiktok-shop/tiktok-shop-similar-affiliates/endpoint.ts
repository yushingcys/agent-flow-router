// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Similar Affiliates",
        summary:
            "Describe a product and find the TikTok Shop affiliate creators who promote products like it, with their sales figures and the products they promote.",
        description:
            "Describe a product and find the TikTok Shop affiliate creators who promote products like it, with their sales figures and the products they promote. Charged per creator returned.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/similar-affiliates",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.similar_affiliates",
    request: { method: "POST", path: "/v1/run/tiktok_shop.similar_affiliates" },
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
