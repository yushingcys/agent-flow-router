// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Comprehensive search",
        summary: "Comprehensive search",
        description:
            "### Purpose:\n- Kuaishou comprehensive search API, supports searching videos, users, etc., and provides multi-dimensional filtering.\n### Parameters:\n- keyword: Search keyword (required)\n- pcursor: Pagination cursor, empty for first request, use pcursor from response for subsequent pages\n- sort_type: Sort type\n    - all: Comprehensive sort (default)\n    - newest: Latest release\n    - most_likes: Most likes\n- publish_time: Publish time filter\n    - all: All time (default)\n    - one_day: Last day\n    - one_week: Last week\n    - one_month: Last month\n- duration: Duration filter\n    - all: All duration (default)\n    - under_1_min: Under 1 minute\n    - 1_to_5_min: 1-5 minutes\n    - over_5_min: Over 5 minutes\n### Returns:\n- Search result data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/search_comprehensive_api_v1_kuaishou_app_search_comprehensive_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/search_comprehensive",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
