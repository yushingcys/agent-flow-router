// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Channel Public Email",
        summary:
            "Get the email address a YouTube creator writes in the channel's public description, the text anyone can read on the About tab.",
        description:
            "Get the email address a YouTube creator writes in the channel's public description, the text anyone can read on the About tab. It never returns the business email YouTube hides behind the View email address button; youtube.channel_contact reveals that one.",
        docsUrl: "https://getanyapi.com/api/youtube/channel-public-email",
        categories: ["youtube"],
        notes: ["Send at least one of: handle, channelId."],
    },
    endpoint: "/youtube.channel_public_email",
    request: { method: "POST", path: "/v1/run/youtube.channel_public_email" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
