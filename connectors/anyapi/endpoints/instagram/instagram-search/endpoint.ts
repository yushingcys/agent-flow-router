// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Search",
        summary:
            "Search Instagram for user profiles by keyword and get matching accounts with handles, names, and links.",
        description:
            "Search Instagram for user profiles by keyword and get matching accounts with handles, names, and links.",
        docsUrl: "https://getanyapi.com/api/instagram/search",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search",
    request: { method: "POST", path: "/v1/run/instagram.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
