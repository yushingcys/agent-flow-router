// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: Get PGY note featured comments",
        summary: "Get PGY note featured comments",
        description:
            '### Purpose:\n- Get the featured comments of a single note, including the blogger\'s own replies\n- Mirrors the "精选评论" (Featured Comments) block in the PGY note detail dialog\n### Request Body Parameters:\n- note_id: Note ID, e.g. "6a85646a0000000006005aea"\n  (from /get_blogger_notes list[].noteId, /get_blogger_notes_v2\n  noteList[].noteInfo.noteId, or /get_content_square results)\n### No paging:\n- Upstream always returns **5 items** and does not support paging, so this endpoint\n  exposes no paging parameters\n- Verified: pageIndex 0/1/2/5/20 and pageSize 5/10/20/50/100 all return the very same\n  batch (identical comment.idStr) — it is a fixed "top 5 featured", not a comment feed\n### Return:\n- `data.data` is an **array** (not an object); each item is one comment thread:\n    - comment: top-level comment. content / createTime / likeCount /\n      subCommentCount / idStr / userIdStr\n    - l1L2Comments[]: replies under it — **the blogger\'s replies live here**;\n      same fields as comment, targetCommentId points at the parent\n    - userMap: {userIdStr: {userNickName, imageUrl, gender}}\n- ⚠️ **Join userMap for nicknames/avatars** — comment and l1L2Comments[] carry only userIdStr\n- ⚠️ id / noteId / userId exceed JS safe integers; always use idStr / noteIdStr / userIdStr\n### Response shape (two layers):\n- `resp["data"]` is PGY\'s raw envelope (with `code`/`msg`/`success`); the payload is one level deeper\n- Correct access: `data = resp["data"]["data"]` — every field listed under "Return" l...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_note_comments_api_v1_xiaohongshu_pgy_get_note_comments_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_note_comments",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
