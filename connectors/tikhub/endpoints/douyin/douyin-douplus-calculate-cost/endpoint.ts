// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: DOU+ cost estimation",
        summary: "DOU+ cost estimation",
        description:
            "### Purpose:\n- DOU+ cost estimation: given delivery account + item(s) + target, return budget combos / price / estimate\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters:\n- cookie: User's www.douyin.com web Cookie (required)\n- sec_uid: sec_uid of the delivery account (required)\n- item_ids: Item id(s), comma separated (required)\n- target_id: Promotion target id, default 31. 31=likes&comments, 32=fans, 33=homepage views, 37=video plays, 45=comment-link clicks, 78=high-quality interaction\n### Return:\n- Budget combos / price / estimated results",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/calculate_cost_api_v1_douyin_douplus_calculate_cost_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/douplus/calculate_cost" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
