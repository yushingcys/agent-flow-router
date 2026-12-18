// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Repository",
        summary:
            "Fetch a GitHub repository's metadata by URL (stars, forks, language, topics, license, and timestamps).",
        description:
            "Fetch a GitHub repository's metadata by URL (stars, forks, language, topics, license, and timestamps).",
        docsUrl: "https://getanyapi.com/api/github/repository",
        categories: ["github"],
    },
    endpoint: "/github.repository",
    request: { method: "POST", path: "/v1/run/github.repository" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
