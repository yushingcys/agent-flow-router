// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch Kuaishou Hot List V2",
        summary: "Fetch Kuaishou Hot List V2",
        description:
            "### Purpose:\n- Fetch Kuaishou Hot List V2\n### Parameters:\n- board_type: Board Type, default is 1:\n    1 - Hot List\n    2 - Entertainment\n    3 - Society\n    4 - Useful\n    5 - Challenge\n    6 - Search\n### Returns:\n- Kuaishou Hot List V2",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_kuaishou_hot_list_v2_api_v1_kuaishou_web_fetch_kuaishou_hot_list_v2_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/fetch_kuaishou_hot_list_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
