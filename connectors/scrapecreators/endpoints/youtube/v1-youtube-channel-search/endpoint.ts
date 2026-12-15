// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Channel Search",
        summary:
            "Search within one YouTube channel using YouTube's native channel search, not global search or local filtering of the channel's latest videos.",
        description:
            "Search within one YouTube channel using YouTube's native channel search, not global search or local filtering of the channel's latest videos. Pass a handle with or without @ and a keyword query. Results can include videos, Shorts, live streams and playlists in separate collections. Keep the same handle and query when passing the previous response's continuationToken. Stop when continuationToken is null; passing the literal continuationToken=null returns an uncharged terminal response. Each successful page costs 1 credit, including pages with no matches; invalid requests and retrieval failures are not charged. YouTube can repeat results across pages, so deduplicate by item ID if needed. No sort, date, duration or result-count filters are supported by this endpoint. The response example is shortened from a real search; result order, counts and pagination tokens can change.",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/channel/search",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/channel/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
