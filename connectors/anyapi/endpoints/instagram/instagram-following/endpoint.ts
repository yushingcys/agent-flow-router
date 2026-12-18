// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Following",
        summary:
            "List about the first 50 accounts a public Instagram user follows: usernames, names, and profile details.",
        description:
            "List about the first 50 accounts a public Instagram user follows: usernames, names, and profile details. Instagram caps these lists, so this returns one page, not the whole list.",
        docsUrl: "https://getanyapi.com/api/instagram/following",
        categories: ["instagram"],
    },
    endpoint: "/instagram.following",
    request: { method: "POST", path: "/v1/run/instagram.following" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00188 },
            label: "request",
        },
    },
});
