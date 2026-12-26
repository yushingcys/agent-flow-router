// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get nearby location content",
        summary: "Get nearby location content",
        description:
            "### Purpose:\n- Get nearby local content aggregation for a location, including nearby places and popular posts\n- Useful for discovering related content in a geographic area\n### Parameters:\n- location_id: Location ID, from post data `location.id` or via `/search_places`",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_location_nearby_api_v1_instagram_v3_get_location_nearby_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_location_nearby",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
