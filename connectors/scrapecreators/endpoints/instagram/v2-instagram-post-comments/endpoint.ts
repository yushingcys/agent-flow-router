// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Comments",
        summary: "Retrieves comments on a public Instagram post or reel.",
        description:
            "Retrieves comments on a public Instagram post or reel. Each comment includes the comment text, creation timestamp, reply count when Instagram provides it, and commenter details such as username, user ID, verification status, and profile picture URL. `child_comment_count` can be null when Instagram does not expose the count publicly. Set `include_replies=true` to fetch the first page of replies for every returned comment. This adds `replies`, `replies_cursor`, and `has_more_replies` to each comment. Successful pages with `comments: []` cost 0 credits, even with `include_replies=true`. Pages with comments cost 1 credit, or 15 credits with `include_replies=true`, even if no replies are returned. Errors are not charged. This option is much slower than a normal comments request and may time out at 29 seconds. Supports cursor-based pagination to load additional comment pages. The first page includes `comment_count`: the total including replies, or null if unavailable. You should expect ~90% success rate.",
        docsUrl: "https://docs.scrapecreators.com/v2/instagram/post/comments",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/instagram/post/comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base request",
                    description: "1 credit for comments page without replies",
                    consumes: { credit: "default", amount: 1 },
                },
                include_replies: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "include_replies surcharge",
                    description:
                        "+14 credits (15 total) when include_replies=true",
                    consumes: { credit: "default", amount: 14 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: data.input.queryParams.include_replies === true
                ? { include_replies: 1 }
                : {},
        }),
        evidence: ({ data }) => ({
            counts: data.input.queryParams.include_replies === true
                ? { include_replies: 1 }
                : {},
        }),
    },
});
