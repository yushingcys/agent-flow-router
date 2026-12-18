// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video detail",
        summary: "Get video detail",
        description:
            "### Purpose:\n- Get the basic detail of a video in Douyin Index video analysis\n### Parameters:\n- item_id: Video ID (Douyin aweme id, numeric string)\n### Return:\n- Video title, cover, duration, publish time, author info and basic metrics",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_base_api_v1_douyin_index_fetch_item_base_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_item_base" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
