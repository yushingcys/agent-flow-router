// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Kick: Livestream",
        summary: "Checks whether a public Kick channel is live.",
        description:
            "Checks whether a public Kick channel is live. When live, `is_live` is `true` and `livestream` contains the stream ID, title (`session_title`), viewer count (`viewers`), category, thumbnail, and a temporary `playback_url` when available. When offline, the request still returns HTTP 200 with `is_live: false` and `livestream: null`. A successful lookup costs 1 credit whether the channel is live or offline. Invalid URLs return 400, channels that do not exist return 404, and upstream failures return 500. These errors cost 0 credits.",
        docsUrl: "https://docs.scrapecreators.com/v1/kick/livestream",
        categories: ["kick"],
    },
    request: { method: "GET", path: "/v1/kick/livestream" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
