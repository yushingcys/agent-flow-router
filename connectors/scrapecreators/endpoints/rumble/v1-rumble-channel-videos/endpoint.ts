// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Rumble: Channel Videos",
        summary: "Gets videos from a Rumble channel by handle or URL.",
        description:
            "Gets videos from a Rumble channel by handle or URL. Returns channel metadata, videos, shorts, and a numeric cursor for the next page.",
        docsUrl: "https://docs.scrapecreators.com/v1/rumble/channel/videos",
        categories: ["rumble"],
    },
    request: { method: "GET", path: "/v1/rumble/channel/videos" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
