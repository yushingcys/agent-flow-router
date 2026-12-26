// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Trends",
        summary:
            "Get current X (Twitter) trends for worldwide, a country, or a city in X ranking order, including the resolved location.",
        description:
            "Get current X (Twitter) trends for worldwide, a country, or a city in X ranking order, including the resolved location.",
        docsUrl: "https://getanyapi.com/api/x-twitter/trends",
        categories: ["twitter"],
    },
    endpoint: "/twitter.trends",
    request: { method: "POST", path: "/v1/run/twitter.trends" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
