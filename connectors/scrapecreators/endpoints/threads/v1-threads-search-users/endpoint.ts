// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Threads: Search Users",
        summary:
            "Searches for Threads users by username, returning matching profiles with username, full_name, profile_pic_url, is_verified, and pk.",
        description:
            "Searches for Threads users by username, returning matching profiles with username, full_name, profile_pic_url, is_verified, and pk. Useful for finding user accounts before fetching their profile or posts.",
        docsUrl: "https://docs.scrapecreators.com/v1/threads/search/users",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/v1/threads/search/users" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
