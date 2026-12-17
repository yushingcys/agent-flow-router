// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Reddit: Profile",
        summary:
            "Get a Reddit user's account ID, profile details, creation time (Unix seconds), and karma.",
        description:
            "Get a Reddit user's account ID, profile details, creation time (Unix seconds), and karma. This endpoint does not return posts or comments. Unavailable profile details or counts are null. When Reddit returns only total karma, link_karma and comment_karma are null, not zero. A successful lookup costs 1 credit; failed lookups are not charged.",
        docsUrl: "https://docs.scrapecreators.com/v1/reddit/profile",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/v1/reddit/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
