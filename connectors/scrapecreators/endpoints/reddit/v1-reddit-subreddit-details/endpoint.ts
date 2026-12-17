// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Reddit: Subreddit Details",
        summary: "Retrieves subreddit metadata by name or URL.",
        description:
            "Retrieves subreddit metadata by name or URL. The subreddit name must be case-sensitive. `subscribers` is the total subscriber count, or null when unavailable. `weekly_active_users` and `weekly_contributions` measure weekly activity, not total subscribers.",
        docsUrl: "https://docs.scrapecreators.com/v1/reddit/subreddit/details",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/v1/reddit/subreddit/details" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
