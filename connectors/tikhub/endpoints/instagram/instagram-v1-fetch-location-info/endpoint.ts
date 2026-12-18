// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get location info",
        summary: "Get location info",
        description:
            "### Purpose:\n- Get detailed information of specified location\n### Parameters:\n- location_id: Location ID\n### Return:\n- `location_info`: Location info including name, address, coordinates etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_location_info_api_v1_instagram_v1_fetch_location_info_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_location_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
