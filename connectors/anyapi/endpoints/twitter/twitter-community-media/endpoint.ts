// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Community Media",
        summary:
            "Fetch the Media tab of a public X (Twitter) community by its URL, as X shows it: posts with photos, videos or GIFs, plus posts whose only media is a link preview card, which come back with an empty...",
        description:
            "Fetch the Media tab of a public X (Twitter) community by its URL, as X shows it: posts with photos, videos or GIFs, plus posts whose only media is a link preview card, which come back with an empty media list. Cursor pagination.",
        docsUrl: "https://getanyapi.com/api/x-twitter/community-media",
        categories: ["twitter"],
    },
    endpoint: "/twitter.community_media",
    request: { method: "POST", path: "/v1/run/twitter.community_media" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0007 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
