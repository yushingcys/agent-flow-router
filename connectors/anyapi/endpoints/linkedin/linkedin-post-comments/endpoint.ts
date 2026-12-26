// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Comments",
        summary:
            "List comments on a LinkedIn post - full text, commenter name/URL/job title, timestamps, and engagement.",
        description:
            "List comments on a LinkedIn post - full text, commenter name/URL/job title, timestamps, and engagement.",
        docsUrl: "https://getanyapi.com/api/linkedin/post-comments",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.post_comments",
    request: { method: "POST", path: "/v1/run/linkedin.post_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00223 },
            label: "request",
        },
    },
});
