// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video",
        summary:
            "Fetch a single TikTok video by URL with its caption and engagement counts (views, likes, comments, shares, saves).",
        description:
            "Fetch a single TikTok video by URL with its caption and engagement counts (views, likes, comments, shares, saves).",
        docsUrl: "https://getanyapi.com/api/tiktok/video",
        categories: ["tiktok"],
        notes: ["Send at least one of: url, id."],
    },
    endpoint: "/tiktok.video",
    request: { method: "POST", path: "/v1/run/tiktok.video" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
