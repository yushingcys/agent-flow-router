// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Yelp Business",
        summary:
            "Fetch a Yelp business page by URL or alias: star rating, review count, price level, categories, address, phone, website and opening hours.",
        description:
            "Fetch a Yelp business page by URL or alias: star rating, review count, price level, categories, address, phone, website and opening hours.",
        docsUrl: "https://getanyapi.com/api/yelp/business",
        categories: ["maps"],
    },
    endpoint: "/yelp.business",
    request: { method: "POST", path: "/v1/run/yelp.business" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
