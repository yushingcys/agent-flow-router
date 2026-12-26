// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Repository README",
        summary:
            "Get a GitHub repository's README by repository URL, as the Markdown text the maintainers wrote, with its file name, path and size.",
        description:
            "Get a GitHub repository's README by repository URL, as the Markdown text the maintainers wrote, with its file name, path and size. Use it to learn what a project does, which models and tools it uses, and how to reach its authors.",
        docsUrl: "https://getanyapi.com/api/github/repository-readme",
        categories: ["github"],
    },
    endpoint: "/github.repository_readme",
    request: { method: "POST", path: "/v1/run/github.repository_readme" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
