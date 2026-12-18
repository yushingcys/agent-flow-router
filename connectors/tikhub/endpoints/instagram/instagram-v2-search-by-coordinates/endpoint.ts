// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Search locations by coordinates",
        summary: "Search locations by coordinates",
        description:
            "### Purpose:\n- Search nearby Instagram locations by GPS coordinates\n### Parameters:\n- latitude: Latitude\n- longitude: Longitude\n### Return:\n- `data.items`: List of nearby locations with name, address, category, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/search_by_coordinates_api_v1_instagram_v2_search_by_coordinates_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/search_by_coordinates",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
