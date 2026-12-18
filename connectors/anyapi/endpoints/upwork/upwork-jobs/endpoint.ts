// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Upwork Jobs",
        summary:
            "Search Upwork job postings by keyword, with up to 25 fresh listings per request.",
        description:
            "Search Upwork job postings by keyword, with up to 25 fresh listings per request.",
        docsUrl: "https://getanyapi.com/api/upwork/jobs",
        categories: ["jobs"],
    },
    endpoint: "/upwork.jobs",
    request: { method: "POST", path: "/v1/run/upwork.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.007 },
            label: "request",
        },
    },
});
