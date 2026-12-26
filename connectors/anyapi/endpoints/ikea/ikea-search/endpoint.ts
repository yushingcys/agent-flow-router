// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI IKEA Search",
        summary:
            "Search IKEA's US store by keyword and get title, price, rating, and image for each product in one normalized response.",
        description:
            "Search IKEA's US store by keyword and get title, price, rating, and image for each product in one normalized response.",
        docsUrl: "https://getanyapi.com/api/ikea/search",
        categories: ["ikea"],
    },
    endpoint: "/ikea.search",
    request: { method: "POST", path: "/v1/run/ikea.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
