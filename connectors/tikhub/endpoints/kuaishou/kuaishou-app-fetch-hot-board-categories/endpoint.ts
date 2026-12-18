// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou hot categories",
        summary: "Kuaishou hot categories",
        description:
            "### Purpose:\n- Kuaishou hot categories\n### Returns:\n- Categories data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_hot_board_categories_api_v1_kuaishou_app_fetch_hot_board_categories_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_hot_board_categories",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
