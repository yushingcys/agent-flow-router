// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Stories (full)",
        summary:
            "Fetch a public Instagram account's currently live stories with media, type, dimensions, posting time, and 24-hour expiry by username.",
        description:
            "Fetch a public Instagram account's currently live stories with media, type, dimensions, posting time, and 24-hour expiry by username.",
        docsUrl: "https://getanyapi.com/api/instagram/stories-full",
        categories: ["instagram"],
    },
    endpoint: "/instagram.stories_full",
    request: { method: "POST", path: "/v1/run/instagram.stories_full" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00215 },
            label: "request",
        },
    },
});
