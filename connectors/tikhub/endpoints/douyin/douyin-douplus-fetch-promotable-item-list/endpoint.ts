// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin DouPlus: Get promotable item list (with like & comment counts)",
        summary: "Get promotable item list (with like & comment counts)",
        description:
            "### Purpose:\n- Get the promotable item (video) list for a given Douyin account on the DOU+ delivery page,\n  including like / comment / play counts per item\n### Parameters:\n- sec_uid: sec_uid of the delivery account (required)\n- count: Number of items, default 30\n- target_id: Promotion target (the goal card on the DOU+ page), default 31 (likes & comments).\n  31=likes&comments, 32=fans, 33=homepage views, 37=video plays, 40=live popularity,\n  45=comment-link clicks, 63=show-to-fans, 78=high-quality interaction. **Keep 31 for a plain video list**\n- aim_ids: Optional advanced parameter — optimization objective code(s), comma separated.\n  **Leave empty** — auto-derived from target_id when omitted; set manually only for advanced cases\n### Return:\n- Promotable item list (item id, title, cover, like / comment / play counts, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_promotable_item_list_api_v1_douyin_douplus_fetch_promotable_item_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_promotable_item_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
