// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou live top list",
        summary: "Kuaishou live top list",
        description:
            '### Purpose:\n- Kuaishou live top list\n### Parameters:\nGet the Kuaishou live top list, support multiple sub-top lists, specific parameters are as follows:\n\n- Corresponding parameters for the live total list:\n    - subTabId = 0\n    - subTabName = None\n- Corresponding parameters for the live music list:\n    - subTabId = 102\n    - subTabName = "Music"\n- Corresponding parameters for the live dance list:\n    - subTabId = 107\n    - subTabName = "Dance"\n- Corresponding parameters for the live beauty list:\n    - subTabId = 101\n    - subTabName = "Beauty"\n- Corresponding parameters for the live national art list:\n    - subTabId = 105\n    - subTabName = "National Art"\n- Corresponding parameters for the live blind date list:\n    - subTabId = 111\n    - subTabName = "Blind Date"\n- Corresponding parameters for the live game list:\n    - subTabId = 106\n    - subTabName = "Game"\n- Corresponding parameters for the live second element list:\n    - subTabId = 110\n    - subTabName = "Second Element"\n- Corresponding parameters for the live story list:\n    - subTabId = 104\n    - subTabName = "Story"\n- Corresponding parameters for the live group broadcast list:\n    - subTabId = 113\n    - subTabName = "Group Broadcast"\n- Corresponding parameters for the live nine-grid list:\n    - subTabId = 114\n    - subTabName = "Nine Grid"\n\n### Returns:\n- List data',
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_live_top_list_api_v1_kuaishou_app_fetch_live_top_list_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_live_top_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
