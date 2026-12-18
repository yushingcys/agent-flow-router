// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Company Search",
        summary:
            "Search LinkedIn companies by keyword with optional location filtering, returning normalized company records.",
        description:
            "Search LinkedIn companies by keyword with optional location filtering, returning normalized company records.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-companies",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_companies",
    request: { method: "POST", path: "/v1/run/linkedin.search_companies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
            label: "request",
        },
    },
});
