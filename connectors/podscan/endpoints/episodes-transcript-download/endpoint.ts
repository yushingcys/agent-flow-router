import { defineEndpoint } from "@shared/core";
import { zPathParams, zQueryParams } from "./schema/inputs.ts";

/** GET /episodes/{episode}/transcript/download */
export default defineEndpoint({
    meta: {
        displayName: "Download Transcript",
        summary:
            "Get an episode transcript as plain text, SRT or WebVTT subtitles.",
        description:
            "The transcript as one text file, returned as a string: txt without " +
            "timestamps, or srt and vtt with them.",
        categories: ["podcasts"],
    },
    request: { method: "GET", path: "/episodes/{episode}/transcript/download" },
    input: { schema: { pathParams: zPathParams, queryParams: zQueryParams } },
});
