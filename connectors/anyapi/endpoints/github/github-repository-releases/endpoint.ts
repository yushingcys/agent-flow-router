// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Repository Releases",
        summary:
            "List releases of a public GitHub repository by URL, with version tags, release notes, publication dates and downloadable assets.",
        description:
            "List releases of a public GitHub repository by URL, with version tags, release notes, publication dates and downloadable assets.",
        docsUrl: "https://getanyapi.com/api/github/repository-releases",
        categories: ["github"],
    },
    endpoint: "/github.repository_releases",
    request: { method: "POST", path: "/v1/run/github.repository_releases" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
