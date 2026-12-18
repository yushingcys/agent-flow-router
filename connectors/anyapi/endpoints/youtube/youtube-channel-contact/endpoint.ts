// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Channel Contact Email",
        summary:
            "Reveal the business inquiry email a YouTube creator publishes behind the channel's View email address button.",
        description:
            "Reveal the business inquiry email a YouTube creator publishes behind the channel's View email address button. YouTube gates that address behind a signed-in Google session and a CAPTCHA, so it is absent from the channel page a logged-out scraper reads.",
        docsUrl: "https://getanyapi.com/api/youtube/channel-contact",
        categories: ["youtube"],
        notes: ["Send at least one of: handle, channelId."],
    },
    endpoint: "/youtube.channel_contact",
    request: { method: "POST", path: "/v1/run/youtube.channel_contact" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0718 },
            label: "request",
        },
    },
});
