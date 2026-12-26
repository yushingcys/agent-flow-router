// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Amazon Search",
        summary:
            "Search Amazon products by search or category URL: title, price, rating, and image for up to 20 products per call.",
        description:
            "Search Amazon products by search or category URL: title, price, rating, and image for up to 20 products per call.",
        docsUrl: "https://getanyapi.com/api/amazon/search",
        categories: ["amazon"],
    },
    endpoint: "/amazon.search",
    request: { method: "POST", path: "/v1/run/amazon.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00075 },
            label: "request",
        },
    },
});
