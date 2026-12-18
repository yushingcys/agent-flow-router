// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch Kuaishou Hot List V1",
        summary: "Fetch Kuaishou Hot List V1",
        description:
            "### Purpose:\n- Fetch Kuaishou Hot List V1\n### Parameters:\n- None\n### Returns:\n- Kuaishou Hot List V1",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_kuaishou_hot_list_v1_api_v1_kuaishou_web_fetch_kuaishou_hot_list_v1_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/fetch_kuaishou_hot_list_v1",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
