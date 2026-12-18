// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou hot board detail",
        summary: "Kuaishou hot board detail",
        description:
            "### Purpose:\n- Kuaishou hot board detail\n### Parameters:\n- boardType: Board type\n- boardId: Board ID\n- boardType and boardId can be obtained from the hot board categories interface.\n### Returns:\n- Detail data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_hot_board_detail_api_v1_kuaishou_app_fetch_hot_board_detail_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_hot_board_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
