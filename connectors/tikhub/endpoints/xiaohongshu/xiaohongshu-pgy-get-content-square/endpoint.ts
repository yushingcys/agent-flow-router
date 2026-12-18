// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu PGY: PGY content square leaderboards",
        summary: "PGY content square leaderboards",
        description:
            '### Purpose:\n- Replica of PGY "Learn Content → Inspiration → Content Square": **no ID required**,\n  directly answers "what content is hot right now"\n- Opposite direction from every other endpoint — this one is an entry point; take the\n  blogger IDs from the returned notes and drill down with the blogger endpoints\n\n### 1. Full Parameter List\n| Param | Required | Default | Description |\n|---|---|---|---|\n| `biz_type` | ✅ | — | Leaderboard, see section 3 |\n| `page_num` | | `1` | Page, 1-100 |\n| `page_size` | | `34` | **1-34** (fixed at 34 on the web page) |\n| `search_word` | | `""` | Keyword; empty = whole board. Comma-separated for batch search |\n| `order_by` | | per board | Sort field, see section 5; empty = board default |\n| `date_range` | | `7` | Window in days: `3` / `7` / `14` / `30` |\n| `sub_biz_type` | | `3` | **Board 8 only**, see section 6 |\n| `category` | | — | **Board 1 only**, see section 4 |\n| `industry` | | — | **Boards 2/3/4/5/6/7/8**, see section 4 |\n| `note_type` / `content_type` / `theme` | | — | See section 6 |\n| `author_type` / `placement` / `marketing_target` | | — | See section 6 |\n| `price` / `fans` | | — | **Board 4 only**, see section 6 |\n\nOmitted filters mean "no limit". **Do not send unused fields as empty strings or 0** —\nthey would be treated as a real filter.\n\n### 2. Paging\nChange `page_num` only and keep every other parameter identical.\n\n**Each board holds exactly 100 items** (`total` is always 100) — this is a leaderboard,\nnot a full search; u...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_content_square_api_v1_xiaohongshu_pgy_get_content_square_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_content_square",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
