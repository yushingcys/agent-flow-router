// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Apple Music: Track",
        summary: "Retrieves public Apple Music song details by id or URL.",
        description:
            "Retrieves public Apple Music song details by id or URL. Album track URLs with an i= song id are supported.",
        docsUrl: "https://docs.scrapecreators.com/v1/apple-music/track",
        categories: ["apple-music"],
    },
    request: { method: "GET", path: "/v1/apple-music/track" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
