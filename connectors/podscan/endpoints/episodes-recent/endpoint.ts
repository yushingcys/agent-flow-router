import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/recent */
export default defineEndpoint({
    meta: {
        displayName: "List New Episodes",
        summary: "List the newest transcribed episodes, by show, category or " +
            "language.",
        description:
            "The latest episodes Podscan ingested and transcribed, up to 7 days " +
            "back by default. Poll it to follow a set of shows.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/recent" },
    input: { schema: { queryParams: zQueryParams } },
});
