// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu: Get Author Commerce Seed Base Info V1",
        summary: "Get Author Commerce Seed Base Info V1",
        description:
            "### Purpose:\n- Get the author's commerce seeding base info\n- The interface data is requested using an enterprise account, which is more expensive.\n### Parameters:\n- oAuthorId: Xingtu author id, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n- _range (optional): Time range, DAY_30 / DAY_90; falls back to the upstream default\n### Return:\n- Author commerce seeding base info",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/author_commerce_seed_base_info_v1_api_v1_douyin_xingtu_author_commerce_seed_base_info_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/author_commerce_seed_base_info_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
