import { defineEndpoint, type Json } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/search/by/feed-and-guid */
export default defineEndpoint({
    meta: {
        displayName: "Find Episode by Feed and GUID",
        summary:
            "Find episodes by RSS feed url plus item guid, one pair or up to " +
            "50.",
        description:
            "Join your own podcast list to Podscan without titles: the feed " +
            "resolves the show and the guid must match exactly inside it.",
        categories: ["podcasts"],
        notes: [
            "Send rss_feed with guid, or items.",
            "A valid feed Podscan does not know yet is queued for import " +
            "(`suggested_feed: true`): try again in a few minutes.",
        ],
    },
    request: { method: "GET", path: "/episodes/search/by/feed-and-guid" },
    input: {
        schema: { queryParams: zQueryParams },
        toRequest: ({ data }) => {
            const { items, ...rest } = data.input.queryParams ?? {};
            const flat: Record<string, Json> = {};
            const rows = Array.isArray(items) ? items : [];
            rows.forEach((item, i) => {
                for (
                    const [key, value] of Object.entries(
                        item as Record<string, Json>,
                    )
                ) flat["items[" + i + "][" + key + "]"] = value;
            });
            return { ...data.input, queryParams: { ...rest, ...flat } };
        },
    },
});
