// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Article",
        summary:
            "Read a public LinkedIn article or newsletter issue by URL, including its full body text, author, publication time, and engagement counts.",
        description:
            "Read a public LinkedIn article or newsletter issue by URL, including its full body text, author, publication time, and engagement counts.",
        docsUrl: "https://getanyapi.com/api/linkedin/article",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.article",
    request: { method: "POST", path: "/v1/run/linkedin.article" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00616 },
            label: "request",
        },
    },
});
