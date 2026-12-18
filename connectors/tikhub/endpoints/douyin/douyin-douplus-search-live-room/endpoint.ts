// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin DouPlus: 搜索直播间(抖音号/昵称)/Search live rooms (by Douyin ID or nickname)",
        summary:
            "搜索直播间(抖音号/昵称)/Search live rooms (by Douyin ID or nickname)",
        description:
            "### Purpose:\n- Search DOU+ live rooms by Douyin ID or nickname, with cursor pagination\n### Parameters:\n- keyword: Douyin ID or nickname (required)\n- cursor: Pagination cursor, 0 for first page, then pass the cursor from the previous response\n- count: Page size, default 10\n### Return:\n- Matched live room list plus pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/search_live_room_api_v1_douyin_douplus_search_live_room_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/search_live_room",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
