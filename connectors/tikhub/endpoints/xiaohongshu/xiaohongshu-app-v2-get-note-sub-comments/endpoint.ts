// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get note sub comments",
        summary: "Get note sub comments",
        description:
            '### Purpose:\n- Get sub-comment (reply) list under a specific comment of a note, using cursor pagination\n### ⚠️ Billing Notice:\n- If a wrong or non-existent note ID / comment ID is passed (or the share link fails to parse), the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- note_id: Note ID, e.g. "699916e6000000001d0253da"\n- share_text: Xiaohongshu sharing link, supports APP and Web sharing links, including `xiaohongshu.com` full links, `xhslink.com` and `xhslink.cn` short links\n- Prefer to use `note_id`, if not, use `share_text`, one of the two parameters is required, if both are carried, `note_id` shall prevail.\n- comment_id: Parent comment ID (required), e.g. "699fb9930000000008030db6"\n- cursor: Pagination cursor, leave empty for first request, extract `cursor` value from `$.data.data.cursor` of previous response for next page\n- index: Pagination index, pass 1 for first request, extract `index` value from `$.data.data.cursor` of previous response for next page\n### Return:\n- Sub-comments data object, including sub-comment list, pagination cursor, etc.\n### Pagination Guide:\n- The `$.data.data.cursor` in response is a JSON object, e.g. `{"cursor":"69a0c134000000000c00910d","index":3}`\n- First request: leave cursor empty, pass index as 1\n- Next page: extract `cursor` and `index` from `$.data.da...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_note_sub_comments_api_v1_xiaohongshu_app_v2_get_note_sub_comments_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_note_sub_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
