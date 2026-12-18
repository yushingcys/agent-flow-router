// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Series Video",
        summary: "Series Video",
        description:
            "### Purpose:\n- Series Video\n### Parameters:\n- offset: Page number, default is 0\n- count: Number per page, default is 16\n- content_type: Subtype, default is 0\n    - 0: Hot list\n    - 101: Sweet pet\n    - 102: Funny\n    - 104: Positive energy\n    - 105: Growth\n    - 106: Suspense\n    - 109: Family\n    - 110: Urban\n    - 112: Fantasy\n    - 113: Fantasy\n    - 114: Workplace\n    - 115: Youth\n    - 116: Ancient costume\n    - 117: Action\n    - 119: Counterattack\n    - 124: Other\n- cookie: User provided Cookie, it is recommended to use your own Douyin Cookie, otherwise there may be a problem of data duplication when paging\n- Guest cookie acquisition interface: https://api.tikhub.io/api/v1/douyin/web/fetch_douyin_web_guest_cookie\n\n### Return:\n- Series Video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_series_aweme_api_v1_douyin_web_fetch_series_aweme_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/fetch_series_aweme" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
