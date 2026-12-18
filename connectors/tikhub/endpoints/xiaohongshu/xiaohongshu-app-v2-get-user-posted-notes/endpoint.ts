// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get user posted notes",
        summary: "Get user posted notes",
        description:
            '### Purpose:\n- Get list of notes posted by a specified user, using cursor pagination\n### ⚠️ Billing Notice:\n- If a wrong or non-existent user ID is passed (or the share link fails to parse), the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- user_id: User ID, e.g. "61b46d790000000010008153"\n- share_text: Xiaohongshu sharing link, supports APP and Web sharing links, including `xiaohongshu.com` full links, `xhslink.com` and `xhslink.cn` short links\n- Prefer to use `user_id`, if not, use `share_text`, one of the two parameters is required, if both are carried, `user_id` shall prevail.\n- cursor: Pagination cursor, leave empty for first request, pass cursor value from previous response for next page\n    - The cursor is usually the note_id of the last note in the notes list\n    - JSON path example: `$.data.data.notes[-1].cursor`\n### Return:\n- User posted notes list data, including basic note info and pagination info\n### Pagination Guide:\n- First request: leave cursor empty\n- Next page: pass cursor value from previous response',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_user_posted_notes_api_v1_xiaohongshu_app_v2_get_user_posted_notes_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_user_posted_notes",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
