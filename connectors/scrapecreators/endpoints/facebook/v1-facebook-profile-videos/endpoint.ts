// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Profile Videos",
        summary:
            "Lists videos Facebook shows in the Page or profile's Videos tab while signed out.",
        description:
            "Lists videos Facebook shows in the Page or profile's Videos tab while signed out. This is separate from the Reels tab and keyword video search, though some of the same videos may appear. Send exactly one of url or cursor. Use url for the first page and the opaque cursor unchanged for each subsequent page. Stop when the response cursor is null. If a client sends the literal query value cursor=null by itself, the API returns an empty videos array and a null cursor without charging. Each video includes a string video_id and a canonical Facebook permalink in url. When available, caption is a string, and created_at (Unix seconds), duration_ms (milliseconds), view_count, and reaction_count are numbers. Unavailable values are null. The illustrative response shows one video on the last page and does not contain real Page data. Each successfully retrieved page costs 1 credit; validation errors and upstream failures are not charged.",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/profile/videos",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/profile/videos" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
