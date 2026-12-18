// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Threads User Search",
        summary:
            "Search Threads users by name or username and get normalized profile records: username, full name, verification, and picture.",
        description:
            "Search Threads users by name or username and get normalized profile records: username, full name, verification, and picture.",
        docsUrl: "https://getanyapi.com/api/threads/search-users",
        categories: ["threads"],
    },
    endpoint: "/threads.search_users",
    request: { method: "POST", path: "/v1/run/threads.search_users" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
