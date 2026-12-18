// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Search user V2",
        summary: "Search user V2",
        description:
            "### Purpose:\n- Search user V2\n- This API is more expensive, but more stable, please check the price list in the user background for specific prices.\n### Parameters:\n- keyword: Search keyword\n- pcursor: Pagination cursor, empty for first page, pass pcursor from previous response\n- user_relation: Relation filter, all / same_city / verified / live / following\n- user_gender: Gender filter, all / male / female\n- fans_sort: Fans sort, default / most_to_least / least_to_most\n### Returns:\n- User data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/search_user_v2_api_v1_kuaishou_app_search_user_v2_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/search_user_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
