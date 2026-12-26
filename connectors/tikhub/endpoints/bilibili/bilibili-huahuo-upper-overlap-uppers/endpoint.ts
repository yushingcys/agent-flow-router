// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creators with overlapping audiences",
        summary: "Get creators with overlapping audiences",
        description:
            "### Purpose:\n- Find creators whose audiences overlap with the target creator for\n  competitor analysis and creator discovery.\n\n### Parameters:\n- `upper_mid`: Required target creator UID.\n- `fans_range`: Follower-size tier, from `9` for more than two million\n  followers down to `2` for 10,000–50,000 followers.\n- `page`: One-based page number.\n\n### Returns:\n- Overlapping creators, audience-overlap metrics, creator profile fields,\n  and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_overlap_uppers_api_v1_bilibili_huahuo_upper_overlap_uppers_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_overlap_uppers",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
