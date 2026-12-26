// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get Author Tags V1",
        summary: "Get Author Tags V1",
        description:
            "### Purpose:\n- Get the author's tags (content tags, persona tags, etc.)\n- The interface data is requested using an enterprise account, which is more expensive.\n### Parameters:\n- starAuthorId: Xingtu author id, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n    - Note: upstream names this parameter starAuthorId, not oAuthorId as in the sibling endpoints\n### Return:\n- Author tags",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/author_tags_v1_api_v1_douyin_xingtu_author_tags_v1_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/xingtu/author_tags_v1" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
