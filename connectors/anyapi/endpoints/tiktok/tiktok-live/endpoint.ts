// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Live",
        summary:
            "Check whether a TikTok creator is live and get the current live room (title, viewers, start time) by handle.",
        description:
            "Check whether a TikTok creator is live and get the current live room (title, viewers, start time) by handle.",
        docsUrl: "https://getanyapi.com/api/tiktok/live",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.live",
    request: { method: "POST", path: "/v1/run/tiktok.live" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
