// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Profile Search",
        summary:
            "Search public Instagram profiles by a bio or caption keyword.",
        description:
            "Search public Instagram profiles by a bio or caption keyword.",
        docsUrl: "https://getanyapi.com/api/instagram/search-profiles",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_profiles",
    request: { method: "POST", path: "/v1/run/instagram.search_profiles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
