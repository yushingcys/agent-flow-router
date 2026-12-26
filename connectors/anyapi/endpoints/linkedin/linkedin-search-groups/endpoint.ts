// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Group Search",
        summary:
            "Search LinkedIn groups by keyword, 10 per page: group name, URL, member count, summary, and logo.",
        description:
            "Search LinkedIn groups by keyword, 10 per page: group name, URL, member count, summary, and logo.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-groups",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_groups",
    request: { method: "POST", path: "/v1/run/linkedin.search_groups" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0013 },
            label: "request",
        },
    },
});
