// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get live room product list data V2",
        summary: "Get live room product list data V2",
        description:
            '### Purpose:\n- Get live room product list data V2\n### Parameters:\n- room_id: Live room id, required parameter.\n- author_id: Anchor id, required parameter.\n- page_size: Number per page, optional parameter, default is 15.\n- offset: Page turning cursor, optional parameter, default is 0, increasing by 15 each time.\n- region: Region, optional parameter, default is `US`, if you use other regions, such as: `VN`, please bring your own Cookie, otherwise you will not be able to get data.\n- cookie: User\'s own cookie, optional parameter, used to crawl data from regions other than `US`.\n### Get Parameters:\n- Step 1: Use the interface `f"{TikHub_Domain}/api/v1/tiktok/web/get_live_room_id"` to get the live room id (room_id).\n- Step 2: Use the interface `f"{TikHub_Domain}/api/v1/tiktok/app/v3/fetch_live_room_info"` to get the live room information.\n- Step 3: Use the JSONPATH in the JSON data returned in the second step to get the value of the field `$.data.data.owner.id_str` as the anchor id (author_id).\n### Return:\n- Live room product list data',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_live_room_product_list_v2_api_v1_tiktok_app_v3_fetch_live_room_product_list_v2_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_live_room_product_list_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
