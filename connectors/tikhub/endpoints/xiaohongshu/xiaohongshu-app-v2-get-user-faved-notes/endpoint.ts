// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get user faved notes",
        summary: "Get user faved notes",
        description:
            '### Purpose:\n- Get list of notes faved by a specified user, using cursor pagination\n### ⚠️ Billing Notice:\n- If a wrong or non-existent user ID is passed (or the share link fails to parse), the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- user_id: User ID, e.g. "5a8cf39111be10466d285d6b"\n- share_text: Xiaohongshu sharing link, supports APP and Web sharing links, including `xiaohongshu.com` full links, `xhslink.com` and `xhslink.cn` short links\n- Prefer to use `user_id`, if not, use `share_text`, one of the two parameters is required, if both are carried, `user_id` shall prevail.\n- cursor: Pagination cursor, leave empty for first request, pass last note_id from previous page for next page\n### Return:\n- User faved notes list data, including basic note info and pagination info\n### Pagination Guide:\n- First request: leave cursor empty\n- Next page: pass last note_id from previous page',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_user_faved_notes_api_v1_xiaohongshu_app_v2_get_user_faved_notes_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_user_faved_notes",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
