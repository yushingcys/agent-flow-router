// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bilibili User Videos",
        summary:
            "List a Bilibili creator's uploaded videos, newest first, with title, duration, cover, publish time and view and danmaku counts, one page of 20 per call.",
        description:
            "List a Bilibili creator's uploaded videos, newest first, with title, duration, cover, publish time and view and danmaku counts, one page of 20 per call.",
        docsUrl: "https://getanyapi.com/api/bilibili/user-videos",
        categories: ["bilibili"],
    },
    endpoint: "/bilibili.user_videos",
    request: { method: "POST", path: "/v1/run/bilibili.user_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
