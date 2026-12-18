// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get note comments",
        summary: "Get note comments",
        description:
            '### Purpose:\n- Get comment list for a specified note, supports pagination and multiple sort strategies\n### ⚠️ Billing Notice:\n- If a wrong or non-existent note ID is passed (or the share link fails to parse), the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- note_id: Note ID, e.g. "697c0eee000000000a03c308"\n- share_text: Xiaohongshu sharing link, supports APP and Web sharing links, including `xiaohongshu.com` full links, `xhslink.com` and `xhslink.cn` short links\n- Prefer to use `note_id`, if not, use `share_text`, one of the two parameters is required, if both are carried, `note_id` shall prevail.\n- cursor: Pagination cursor, leave empty for first request, pass cursor value from previous response for next page\n- index: Comment index, pass 0 for first request, pass index value from previous response for next page\n- pageArea: Fold status, default "UNFOLDED" (unfolded), pass pageArea value from previous response for next page\n- sort_strategy: Sort strategy\n    - "latest_v2": Sort by time desc (latest, recommended default)\n    - "like_count": Sort by like_count\n    - "default": Sort by default (not recommended, may cause missing or duplicate comments when paginating)\n### Return:\n- Comments data object, including comment list, pagination cursor, etc.\n### Pagination Guide:\n- First request: leave ...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_note_comments_api_v1_xiaohongshu_app_v2_get_note_comments_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_note_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
