// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators GitHub: Pull Requests",
        summary:
            "Searches public GitHub pull requests authored by a user using GitHub's public search index.",
        description:
            "Searches public GitHub pull requests authored by a user using GitHub's public search index. Pass username, handle, or url. Optional since and until filters use YYYY-MM-DD created dates. Results include the PR title, repo, state, created_at, and url, sorted by newest created first.",
        docsUrl: "https://docs.scrapecreators.com/v1/github/user/pull-requests",
        categories: ["github"],
    },
    request: { method: "GET", path: "/v1/github/user/pull-requests" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
