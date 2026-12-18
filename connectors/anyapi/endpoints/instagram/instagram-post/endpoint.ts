// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Post",
        summary:
            "Fetch a single Instagram post or reel by URL (media URLs, like count, owner, type) as normalized JSON.",
        description:
            "Fetch a single Instagram post or reel by URL (media URLs, like count, owner, type) as normalized JSON. Turn on hostVideo to also get the post's video on a hosted MP4 link that plays without an Instagram session, charged as an extra on top of the price. If you want the spoken words as well, instagram.reel_transcript transcribes the same reel.",
        docsUrl: "https://getanyapi.com/api/instagram/post",
        categories: ["instagram"],
    },
    endpoint: "/instagram.post",
    request: { method: "POST", path: "/v1/run/instagram.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0005 },
                    label: "base fee",
                },
                hosting: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0045 },
                    label: "hosted MP4 link",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { ...(data.input.body.hostVideo ? { hosting: 1 } : {}) },
        }),
        evidence: ({ data }) => ({
            counts: { ...(data.input.body.hostVideo ? { hosting: 1 } : {}) },
        }),
    },
});
