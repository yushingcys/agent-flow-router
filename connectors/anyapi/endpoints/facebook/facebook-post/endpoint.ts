// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Post",
        summary:
            "Fetch a single Facebook post by URL with its text and engagement counts (likes, comments, shares, views).",
        description:
            "Fetch a single Facebook post by URL with its text and engagement counts (likes, comments, shares, views).",
        docsUrl: "https://getanyapi.com/api/facebook/post",
        categories: ["facebook"],
    },
    endpoint: "/facebook.post",
    request: { method: "POST", path: "/v1/run/facebook.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00049 },
            label: "request",
        },
    },
});
