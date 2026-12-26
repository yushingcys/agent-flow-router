// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post",
        summary:
            "Fetch a single LinkedIn post or article by URL (title, text, author, like and comment counts, publish date).",
        description:
            "Fetch a single LinkedIn post or article by URL (title, text, author, like and comment counts, publish date).",
        docsUrl: "https://getanyapi.com/api/linkedin/post",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.post",
    request: { method: "POST", path: "/v1/run/linkedin.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00052 },
            label: "request",
        },
    },
});
