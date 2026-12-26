// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub User Contributions",
        summary:
            "Fetch a GitHub user's contribution graph for a year (total contributions plus per-day counts and heatmap intensity).",
        description:
            "Fetch a GitHub user's contribution graph for a year (total contributions plus per-day counts and heatmap intensity).",
        docsUrl: "https://getanyapi.com/api/github/user-contributions",
        categories: ["github"],
    },
    endpoint: "/github.user_contributions",
    request: { method: "POST", path: "/v1/run/github.user_contributions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
