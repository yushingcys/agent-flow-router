// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Patents",
        summary:
            "Search Google Patents with title, patent number, inventor, assignee, key dates, and PDF link.",
        description:
            "Search Google Patents with title, patent number, inventor, assignee, key dates, and PDF link.",
        docsUrl: "https://getanyapi.com/api/google/patents",
        categories: ["patents"],
    },
    endpoint: "/google.patents",
    request: { method: "POST", path: "/v1/run/google.patents" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
