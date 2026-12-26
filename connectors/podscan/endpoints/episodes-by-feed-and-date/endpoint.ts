import { defineEndpoint, type Json } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/search/by/feed-and-date */
export default defineEndpoint({
    meta: {
        displayName: "Find Episode by Feed and Date",
        summary:
            "Find a show's episodes published near a given time, one pair or up " +
            "to 50.",
        description:
            "For feeds without stable guids: the show's episodes within a time " +
            "window around the publish time, closest first.",
        categories: ["podcasts"],
        notes: [
            "Send rss_feed with posted_at, or items.",
            "A valid feed Podscan does not know yet is queued for import " +
            "(`suggested_feed: true`): try again in a few minutes.",
        ],
    },
    request: { method: "GET", path: "/episodes/search/by/feed-and-date" },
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
