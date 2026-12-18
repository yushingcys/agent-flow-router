// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get creators card",
        summary: "Get creators card",
        description:
            '### Purpose:\n- Batch fetch creator cards including audience profile, follower growth, overall performance and recent posts\n- Pairs with the Top Contents ranking to analyze the creators behind trending videos\n\n### Parameters:\n- tt_uids: Creator ID list, obtained from `itemInfo.creatorID` of /get_top_contents_list, multiple IDs allowed\n- need_loader_list: Data module IDs to return, omit for all. Options:\n    - `101`: Creator basic info\n    - `102`: Quote and price index\n    - `103`: Creator basic info\n    - `104`: Statistics (audience profile / follower trend / overall performance / video performance)\n    - `105`: Recent posts\n    - `106`: Creator marketplace status\n    - `107`: Content labels\n    - `125`: Creator type and display info\n- creator_type: Creator type, default 2\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Request Example:\n```json\n{\n    "tt_uids": ["103641138313531392"],\n    "need_loader_list": [101, 104, 105],\n    "creator_type": 2\n}\n```\n\n### Return Description:\n- `creators`: Creator card list; returned fields depend on need_loader_list\n  (ttUID / creatorTTInfo / statisticData / recentItems / contentLabels / creatorProfile / priceIndex / esData)',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_creators_card_api_v1_tiktok_ads_get_creators_card_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_creators_card" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
