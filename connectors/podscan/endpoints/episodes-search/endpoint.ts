import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/search */
export default defineEndpoint({
    meta: {
        displayName: "Search Podcast Episodes",
        summary:
            "Find podcast episodes whose transcript, title or description " +
            "mentions something.",
        description:
            "Full-text search over what was said on podcasts. Filter by show, " +
            "category, language, region, date, length, audience size, guests " +
            "and sponsors. Results carry the transcript, summary, hosts, " +
            "guests, sponsors and topics.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/search" },
    input: { schema: { queryParams: zQueryParams } },
});
