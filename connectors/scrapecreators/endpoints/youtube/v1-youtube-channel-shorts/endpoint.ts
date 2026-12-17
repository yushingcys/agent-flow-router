// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Channel Shorts",
        summary:
            "Retrieves a paginated list of short-form videos (Shorts) from a YouTube channel, including each short's title, URL, view count (views), likes, comments, description, and publish date.",
        description:
            "Retrieves a paginated list of short-form videos (Shorts) from a YouTube channel, including each short's title, URL, view count (views), likes, comments, description, and publish date. publishDate is a full ISO 8601 timestamp with an offset when YouTube exposes the exact publish time; otherwise it is null. It does not return date-only strings. Supports sorting by newest or popular; use the continuationToken to page through all results. Returns data in the shorts array. Shorts can still be returned with likes and other metadata when views are unavailable: viewCountInt is null and viewCountText may be omitted. YouTube's 'No views' display alone is not treated as a confirmed numeric zero. A numeric zero supplied by YouTube remains 0.",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/channel/shorts",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/channel/shorts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
