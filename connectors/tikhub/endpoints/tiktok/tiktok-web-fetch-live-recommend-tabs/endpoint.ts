// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Web: Get available tags for live room homepage recommendation",
        summary: "Get available tags for live room homepage recommendation",
        description:
            "### Purpose:\n- Get the available tag (live category tab) list for live room homepage recommendation\n- Works together with `/fetch_live_recommend` to discover the available values of its `related_live_tag` parameter\n### Parameters:\n- logid: Pagination cursor. Leave empty for the first page; to load the next page, pass the `logid` value returned by the previous response\n### Return:\n- Available tag (live category tab) list\n- logid: The log id of this request (from the `x-tt-logid` response header); pass it back as `logid` to load more\n### Note:\n- The available values of `related_live_tag` are not fixed and may change by region/time, so it is recommended to fetch them in real time before use.\n### Pagination:\n1. For the first request leave `logid` empty, and read the returned `logid` from the result.\n2. To load the next page, pass the previous `logid` back as the `logid` parameter (internally converted to TikTok's req_id).",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_live_recommend_tabs_api_v1_tiktok_web_fetch_live_recommend_tabs_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_live_recommend_tabs",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
