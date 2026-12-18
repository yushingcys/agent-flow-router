// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Extract user ID",
        summary: "Extract user ID",
        description:
            "### Purpose:\n- Extract user ID\n### Parameters:\n- share_link: User share link\n### Return:\n- User ID",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_get_user_id_api_v1_bilibili_web_fetch_get_user_id_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_get_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
