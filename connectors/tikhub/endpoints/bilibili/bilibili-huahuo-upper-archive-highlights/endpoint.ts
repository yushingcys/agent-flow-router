// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator video highlights",
        summary: "Get creator video highlights",
        description:
            "### Purpose:\n- Review video highlights within a selected period and identify high-potential content.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n- `day_range`: Period: `1` last 30 days, `2` last 90 days, or `3` last\n  180 days. Defaults to `3`.\n\n### Returns:\n- Highlight labels and aggregate statistics such as site-wide top videos,\n  popular videos, and high-value videos.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_archive_highlights_api_v1_bilibili_huahuo_upper_archive_highlights_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_archive_highlights",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
