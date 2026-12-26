// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get X-Huo ranking periods",
        summary: "Get X-Huo ranking periods",
        description:
            "### Purpose:\n- Get valid monthly or quarterly X-Huo periods for `popular_up_x_huo` requests.\n\n### Parameters:\n- `rank_date_type`: Ranking period type: `1` monthly or `2` quarterly.\n\n### Returns:\n- An ascending list of `YYYY-MM` periods. The final item is the latest\n  completed period; the current incomplete period is excluded.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/x_huo_date_options_api_v1_bilibili_huahuo_x_huo_date_options_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/x_huo_date_options",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
