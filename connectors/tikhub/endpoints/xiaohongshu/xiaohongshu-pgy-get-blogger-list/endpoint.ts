// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Xiaohongshu PGY: 蒲公英笔记博主广场（找博主/选号）/PGY note blogger square",
        summary: "蒲公英笔记博主广场（找博主/选号）/PGY note blogger square",
        description:
            '### Purpose:\n- Full replica of PGY "Find Bloggers → Note Blogger Square"; ~60 filters grouped into 7 objects\n- Each result embeds ~140 fields (quotes, read/engagement medians, live sessions, ...)\n\n### 1. Search & Sort\n| Param | Description |\n|---|---|\n| `keyword` | Search term; empty = filter only |\n| `search_type` | `1`=find bloggers by note keyword (default), `0`=search by nickname |\n| `column` | Sort field, **34 options** — see the Chinese table above for the full list with labels |\n| `similar_user_id` | **Find similar bloggers**: pass a blogger\'s userId; results can be **combined with every filter below** |\n| `similar_word` | Nickname echo for `similar_user_id`; does not affect results |\n| `sort` | `desc` (default) / `asc` |\n| `brand_user_id` | Brand/advertiser user ID, optional; enables brand-specific recommendation and "already cooperated" marks |\n\n### 2. Filter Groups\n| Group | Covers |\n|---|---|\n| `goal` | Marketing goal (exposure / seeding / conversion × metric × cost or scale) |\n| `blogger` | Category, persona, expertise, content theme, top-20 crowds, industry-specific portrait, estimated consumption, note category, gender, location, agency status |\n| `fans` | Fans count, age, gender, location, marital status, consumption level, parenting stage, phone price, phone brand |\n| `note` | Organic note impression / read / engagement medians, 1000-like ratio, note type |\n| `coop` | Quotes, order count, credit score, recent industries & brands, reach scale, estimated CPM ...',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-PGY-API/get_blogger_list_api_v1_xiaohongshu_pgy_get_blogger_list_post",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/xiaohongshu/pgy/get_blogger_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
