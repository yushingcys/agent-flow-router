// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Article",
        summary:
            "Get a public X long-form article from its wrapper post URL, including its author, engagement, cover image, and structured content blocks.",
        description:
            "Get a public X long-form article from its wrapper post URL, including its author, engagement, cover image, and structured content blocks.",
        docsUrl: "https://getanyapi.com/api/x-twitter/article",
        categories: ["twitter"],
    },
    endpoint: "/twitter.article",
    request: { method: "POST", path: "/v1/run/twitter.article" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00042 },
            label: "request",
        },
    },
});
