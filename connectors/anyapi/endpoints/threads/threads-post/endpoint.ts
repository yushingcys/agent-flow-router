// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Threads Post",
        summary:
            "Fetch a single Threads post by URL: text, author, engagement counts, and timestamp.",
        description:
            "Fetch a single Threads post by URL: text, author, engagement counts, and timestamp.",
        docsUrl: "https://getanyapi.com/api/threads/post",
        categories: ["threads"],
    },
    endpoint: "/threads.post",
    request: { method: "POST", path: "/v1/run/threads.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});
