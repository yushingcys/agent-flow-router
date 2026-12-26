// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creator filter panel configuration",
        summary: "Get creator filter panel configuration",
        description:
            "### Purpose:\n- Retrieve the creator-filter configuration for a selected industry strategy panel.\n\n### Parameters:\n- `panel_type`: Strategy panel: `0` general, `1` gaming, `2` beauty,\n  `3` digital products, `4` automotive, `5` performance, `6` food and\n  beverage, or `8` internet services.\n\n### Returns:\n- A configuration tree containing filter groups, fields, labels, option values,\n  and display order.\n- `search_upper.label_array` uses only node `value`s from the “Content type”\n  group, with every selected content type in one inner array. A single Outdoor\n  adventure selection is `[[794]]`; Outdoor adventure, AI short film, and AI\n  entertainment together are `[[794,747,748]]`.\n- `label_array` is only for content types. Cooperation-pricing options are\n  returned at `data.price_info_options` by `square_static_info`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_label_tree_api_v1_bilibili_huahuo_upper_label_tree_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_label_tree",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
