// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Categories",
        summary:
            "List the TikTok Shop category tree for a market: top-level categories with ids, slugs, and images, each with its child categories.",
        description:
            "List the TikTok Shop category tree for a market: top-level categories with ids, slugs, and images, each with its child categories.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/categories",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.categories",
    request: { method: "POST", path: "/v1/run/tiktok_shop.categories" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
