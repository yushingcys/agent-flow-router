// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Kick: Channel Follower Count",
        summary:
            "Returns Kick's exact integer `followers_count`, not a rounded display value or a subscriber count.",
        description:
            "Returns Kick's exact integer `followers_count`, not a rounded display value or a subscriber count. Costs 1 credit when the count is returned. Invalid URLs (400), missing public channels (404), and unavailable exact counts (502) are not charged.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/kick/channel/follower-count",
        categories: ["kick"],
    },
    request: { method: "GET", path: "/v1/kick/channel/follower-count" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
