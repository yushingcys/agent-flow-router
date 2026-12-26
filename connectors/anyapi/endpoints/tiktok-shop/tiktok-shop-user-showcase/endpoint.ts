// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop User Showcase",
        summary:
            "List the TikTok Shop products a creator showcases (title, price, rating, and sales per product).",
        description:
            "List the TikTok Shop products a creator showcases (title, price, rating, and sales per product).",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/user-showcase",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.user_showcase",
    request: { method: "POST", path: "/v1/run/tiktok_shop.user_showcase" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
