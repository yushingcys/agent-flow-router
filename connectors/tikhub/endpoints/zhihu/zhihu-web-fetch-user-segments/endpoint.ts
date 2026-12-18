// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Segments",
        summary: "Get Zhihu User Segments",
        description:
            "### Purpose:\n- Get a Zhihu user's highlighted segments (lineComments)\n### Parameters:\n- user_url_token: MUST be the user's **member hash id** (e.g. c72367...), not the url_token\n- content_type: Content type, all for all\n- offset: Offset\n- limit: Number per page\n### Returns:\n- Zhihu User Segments",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_segments_api_v1_zhihu_web_fetch_user_segments_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_user_segments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
