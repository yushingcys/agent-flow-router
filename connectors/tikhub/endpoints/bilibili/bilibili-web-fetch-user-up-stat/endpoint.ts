// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get UP stat (total views and likes)",
        summary: "Get UP stat (total views and likes)",
        description:
            "### Purpose:\n- Get UP stat (total video views and total likes)\n### Parameters:\n- uid: User UID\n### Return:\n- UP stat data\n    - archive.view: Total video views\n    - likes: Total likes",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_user_up_stat_api_v1_bilibili_web_fetch_user_up_stat_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_user_up_stat" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
