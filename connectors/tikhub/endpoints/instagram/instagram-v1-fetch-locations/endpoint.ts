// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get locations by city",
        summary: "Get locations by city",
        description:
            "### Purpose:\n- Get Instagram locations list of specified city\n### Parameters:\n- city_id: City ID (from fetch_cities API)\n- page: Page number, default 1\n### Return:\n- `country_info`: Country info\n- `city_info`: City info\n- `location_list`: Locations list\n- `next_page`: Next page number",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_locations_api_v1_instagram_v1_fetch_locations_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_locations" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
