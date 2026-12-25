// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get X-Huo ranking industries",
        summary: "Get X-Huo ranking industries",
        description:
            "### Purpose:\n- Retrieve the two-level X-Huo industry tree used by creator and product rankings.\n\n### Parameters:\n- `scene`: Ranking scene: `1` creator ranking or `2` product ranking. The\n  industry ID sets are different between scenes.\n\n### Returns:\n- A two-level industry list whose node `id` values can be passed as\n  `x_huo_industry_id` to the matching ranking endpoints.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/x_huo_industry_drop_api_v1_bilibili_huahuo_x_huo_industry_drop_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/x_huo_industry_drop",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
