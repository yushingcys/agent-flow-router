// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: User Tagged Posts",
        summary:
            "Finds up to 10 verified, search-indexed public posts per page where the user is tagged in the media.",
        description:
            "Finds up to 10 verified, search-indexed public posts per page where the user is tagged in the media. Caption mentions alone do not count. Image URLs are returned when available, but individual image sizes may be null. Results may be missing, older, or ordered differently than in Instagram's Tagged tab. Keep passing the returned cursor while has_more is true, even if a page is empty. Using an older Instagram cursor starts the indexed results from the beginning and may repeat posts you already saw.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/instagram/user/tagged-posts",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/user/tagged-posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
