// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get audience packages",
        summary: "Get audience packages",
        description:
            "### Purpose:\n- Retrieve custom audience packages available to the current advertiser\n  for audience-matching filters.\n\n### Parameters:\n- None.\n\n### Returns:\n- Audience package IDs, names, labels, and available matching metrics. Put the\n  selected custom package ID in `search_upper.dmp_group_id`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/dmp_pkg_list_api_v1_bilibili_huahuo_dmp_pkg_list_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/dmp_pkg_list" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
