// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Product Affiliates",
        summary:
            "Find the TikTok creators who promote a TikTok Shop product, with the sales each drives and the other products they promote.",
        description:
            "Find the TikTok creators who promote a TikTok Shop product, with the sales each drives and the other products they promote. Charged per creator returned.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/product-affiliates",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.product_affiliates",
    request: { method: "POST", path: "/v1/run/tiktok_shop.product_affiliates" },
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
