// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get region options",
        summary: "Get region options",
        description:
            '### Purpose:\n- Retrieve the province/city hierarchy used by creator residence filters.\n\n### Parameters:\n- None.\n\n### Returns:\n- Put selected primary-node `value`s in `search_upper.region_id`, and selected\n  `children[].value`s in `search_upper.second_region_id`.\n- For multiple selections, collect all values in their respective arrays. For\n  example: `{"region_id":[4,5,23],"second_region_id":[51,50]}`.',
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/region_drop_api_v1_bilibili_huahuo_region_drop_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/region_drop" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
