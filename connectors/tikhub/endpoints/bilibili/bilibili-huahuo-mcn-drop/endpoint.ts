// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get MCN organizations",
        summary: "Get MCN organizations",
        description:
            "### Purpose:\n- Retrieve MCN organizations available for creator search filters.\n\n### Parameters:\n- `name`: Optional partial MCN name. An empty string returns all available results.\n\n### Returns:\n- MCN organization IDs, names, and display information. Put selected IDs in\n  the `search_upper.mcn_ids` array.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/mcn_drop_api_v1_bilibili_huahuo_mcn_drop_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/mcn_drop" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
