// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Video List",
        summary: "Get Zhihu Video List",
        description:
            "### Purpose:\n- Get Zhihu Video List\n### Parameters:\n- offset: Offset\n- limit: Number of videos per page\n### Returns:\n- Zhihu Video List",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_video_list_api_v1_zhihu_web_fetch_video_list_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_video_list" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
