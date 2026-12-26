import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /podcasts/{podcast}/episodes */
export default defineEndpoint({
    meta: {
        displayName: "List Podcast Episodes",
        summary:
            "List a podcast's episodes with transcripts, by date, title, guests " +
            "or sponsors.",
        description:
            "The back catalog of one show, newest first, each episode with its " +
            "transcript, hosts, guests, sponsors, topics and summary. Set " +
            "exclude_transcript for a fast, small list.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/podcasts/{podcast}/episodes" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
