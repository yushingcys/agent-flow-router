// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { durablePoll, durableStart } from "../../../schema/durable.ts";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Channel Contact Email",
        summary:
            "Reveal the business inquiry email a YouTube creator publishes behind the channel's View email address button.",
        description:
            "Reveal the business inquiry email a YouTube creator publishes behind the channel's View email address button. YouTube gates that address behind a signed-in Google session and a CAPTCHA, so it is absent from the channel page a logged-out scraper reads. Each lookup runs on one source only and never moves to another: the cheapest source unless the call names one. An email found inside the call is charged that source's price, and a channel with no email is free. A lookup the source cannot answer yet takes minutes to hours: it is charged when the lookup starts, refunded automatically if no email is found within 48 hours, and the call returns a request id at once with a link that collects the answer later with no API key. A finished answer stays readable for 3 days after it is found, or for 24 hours when the account keeps no responses. Set `fresh` to true to have the address read from YouTube now instead of one a source already holds: that costs more per email found, and it runs only on the source that offers it.",
        docsUrl: "https://getanyapi.com/api/youtube/channel-contact",
        categories: ["youtube"],
        notes: [
            "Send at least one of: handle, channelId.",
            "A lookup still running after about ten minutes settles at its price and returns `collectUrl`, a link that needs no API key: read it every 5 seconds or slower until `status` is `succeeded` (up to 48 hours). That charge stands even if no email turns up.",
        ],
    },
    endpoint: "/youtube.channel_contact",
    request: { method: "POST", path: "/v1/run/youtube.channel_contact" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { runMs: 1_800_000, pollMs: 5_000 },
    lifecycle: { start: durableStart, poll: durablePoll },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                hits: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.11 },
                    label: "email found",
                },
                fresh: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.342 },
                    label: "up-to-date email read",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { hits: 1, fresh: data.input.body.fresh ? 1 : 0 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                hits: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : 1,
                fresh: utils.json.optionalNum(data.output, "$.costUsd") !== 0 &&
                        data.input.body.fresh
                    ? 1
                    : 0,
            },
        }),
    },
});
