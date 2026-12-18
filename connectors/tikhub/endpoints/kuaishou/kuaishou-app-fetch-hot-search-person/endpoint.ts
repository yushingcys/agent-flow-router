// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou hot search person board",
        summary: "Kuaishou hot search person board",
        description:
            "### Purpose:\n- Kuaishou hot search person board\n### Returns:\n- Board data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_hot_search_person_api_v1_kuaishou_app_fetch_hot_search_person_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_hot_search_person",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
