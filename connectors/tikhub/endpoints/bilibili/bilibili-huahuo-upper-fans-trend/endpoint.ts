// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator follower trends",
        summary: "Get creator follower trends",
        description:
            "### Purpose:\n- Review follower size and growth velocity to evaluate account momentum and stability.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n- `query_type`: Data mode: `1` total followers or `2` follower growth.\n  Defaults to `1`.\n\n### Returns:\n- Daily follower trend data and growth amount/rate for the last 7, 30, 90,\n  180, and 365 days.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_fans_trend_api_v1_bilibili_huahuo_upper_fans_trend_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_fans_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
