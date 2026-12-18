// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Repository Forks",
        summary:
            "List the forks of a GitHub repository by repository URL, with each fork's owner, description, stars, language and last push.",
        description:
            "List the forks of a GitHub repository by repository URL, with each fork's owner, description, stars, language and last push. Sort by newest, oldest or most starred.",
        docsUrl: "https://getanyapi.com/api/github/repository-forks",
        categories: ["github"],
    },
    endpoint: "/github.repository_forks",
    request: { method: "POST", path: "/v1/run/github.repository_forks" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
