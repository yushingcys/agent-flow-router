// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get video partition options",
        summary: "Get video partition options",
        description:
            "### Purpose:\n- Retrieve video content categories used to filter creators or content by topic.\n\n### Parameters:\n- None.\n\n### Returns:\n- First- and second-level video category IDs, names, and hierarchy. Put the\n  selected first-level ID in `search_upper.partition_id` and second-level IDs\n  in `search_upper.second_partition_id`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/partition_drop_api_v1_bilibili_huahuo_partition_drop_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/partition_drop" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
