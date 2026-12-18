// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Search locations",
        summary: "Search locations",
        description:
            "### Purpose:\n- Search Instagram locations by keyword\n### Parameters:\n- keyword: Search keyword (location name, city, etc.)\n### Return:\n- `data.items`: List of locations with name, address, coordinates, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/search_locations_api_v1_instagram_v2_search_locations_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/search_locations" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
