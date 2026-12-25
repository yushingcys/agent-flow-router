// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Shein Search",
        summary:
            "Search the Shein US store by keyword and get title, price, original price, stock, rating, review count, category and image for each product in one normalized response.",
        description:
            "Search the Shein US store by keyword and get title, price, original price, stock, rating, review count, category and image for each product in one normalized response.",
        docsUrl: "https://getanyapi.com/api/shein/search",
        categories: ["shein"],
    },
    endpoint: "/shein.search",
    request: { method: "POST", path: "/v1/run/shein.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0048 },
            label: "request",
        },
    },
});
