// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Video Sponsors",
        summary: "Experimental endpoint.",
        description:
            "Experimental endpoint. Checks a YouTube video for the paid-promotion disclosure and infers likely sponsors/promoted brands from the public description, description links, promo-code text, and transcript. YouTube tells us that a video contains paid promotion, but it does not always tell us the sponsor directly, so this endpoint returns suspected sponsors with confidence and evidence. This is inferred, not an official YouTube sponsor field. Feedback welcome: support@scrapecreators.com",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/video/sponsors",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/video/sponsors" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
