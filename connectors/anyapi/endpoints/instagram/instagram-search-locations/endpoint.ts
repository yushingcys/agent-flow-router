// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Location Search",
        summary:
            "Search Instagram locations by keyword and return each place's id, name, address and coordinates.",
        description:
            "Search Instagram locations by keyword and return each place's id, name, address and coordinates.",
        docsUrl: "https://getanyapi.com/api/instagram/search-locations",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_locations",
    request: { method: "POST", path: "/v1/run/instagram.search_locations" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
