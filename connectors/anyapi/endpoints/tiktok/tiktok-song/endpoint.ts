// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Song",
        summary:
            "Fetch details for a TikTok song or sound (title, author, duration, cover art, and how many videos use it).",
        description:
            "Fetch details for a TikTok song or sound (title, author, duration, cover art, and how many videos use it).",
        docsUrl: "https://getanyapi.com/api/tiktok/song",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.song",
    request: { method: "POST", path: "/v1/run/tiktok.song" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});
