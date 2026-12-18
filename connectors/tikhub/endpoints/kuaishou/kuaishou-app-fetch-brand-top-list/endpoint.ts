// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou brand top list",
        summary: "Kuaishou brand top list",
        description:
            '### Purpose:\n- Kuaishou brand top list\n### Parameters:\nGet the Kuaishou brand top list, support multiple sub-top lists, specific parameters are as follows:\n\n- Corresponding parameters for the brand hot beauty list:\n    - subTabId = 0\n    - subTabName = None\n- Corresponding parameters for the brand hot clothing list:\n    - subTabId = 131\n    - subTabName = "Clothing"\n- Corresponding parameters for the brand hot car list:\n    - subTabId = 1\n    - subTabName = "Car"\n- Corresponding parameters for the brand hot game list:\n    - subTabId = 25\n    - subTabName = "Game"\n- Corresponding parameters for the brand hot medical health list:\n    - subTabId = 24\n    - subTabName = "Medical Health"\n- Corresponding parameters for the brand hot 3C digital list:\n    - subTabId = 130\n    - subTabName = "3C Digital"\n- Corresponding parameters for the brand hot mobile phone list:\n    - subTabId = 128\n    - subTabName = "Mobile Phone"\n- Corresponding parameters for the brand hot home appliance list:\n    - subTabId = 11\n    - subTabName = "Home Appliance"\n- Corresponding parameters for the brand hot maternal and child list:\n    - subTabId = 4\n    - subTabName = "Maternal and Child"\n- Corresponding parameters for the brand hot food and beverage list:\n    - subTabId = 2\n    - subTabName = "Food and Beverage"\n\n\n### Returns:\n- List data',
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_brand_top_list_api_v1_kuaishou_app_fetch_brand_top_list_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_brand_top_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
