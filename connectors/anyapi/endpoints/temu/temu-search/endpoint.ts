// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Temu Search",
        summary:
            "Search the Temu US store by keyword and get title, price, original price, units sold, rating, review count, brand and image for each product in one normalized response.",
        description:
            "Search the Temu US store by keyword and get title, price, original price, units sold, rating, review count, brand and image for each product in one normalized response.",
        docsUrl: "https://getanyapi.com/api/temu/search",
        categories: ["temu"],
    },
    endpoint: "/temu.search",
    request: { method: "POST", path: "/v1/run/temu.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0048 },
            label: "request",
        },
    },
});
