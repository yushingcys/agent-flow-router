// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou shopping top list",
        summary: "Kuaishou shopping top list",
        description:
            '### Purpose:\n- Kuaishou shopping top list\n### Parameters:\nGet the Kuaishou shopping top list, support multiple sub-top lists, specific parameters are as follows:\n\n- Corresponding parameters for the shopping hot anchor list:\n    - subTabId = 0\n    - subTabName = None\n- Corresponding parameters for the shopping hot selling product list:\n    - subTabId = 102\n    - subTabName = "Hot Selling Product"\n\n### Returns:\n- List data',
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_shopping_top_list_api_v1_kuaishou_app_fetch_shopping_top_list_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_shopping_top_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
