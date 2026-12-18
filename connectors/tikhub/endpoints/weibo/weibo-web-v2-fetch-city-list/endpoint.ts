// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Region City List",
        summary: "Region City List",
        description:
            "### Purpose:\n- Get region city mapping data for region filter parameter in user search APIs.\n### Parameters:\n- normalized: Whether to return normalized structure (default True)\n### Return:\n- Province-city mapping data, for region parameter in fetch_user_search and other APIs\n### Note:\n- Returned code format is custom:province_code:city_code, e.g. custom:11:1",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_city_list_api_v1_weibo_web_v2_fetch_city_list_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_city_list" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
