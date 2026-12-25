// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get location info",
        summary: "Get location info",
        description:
            "### Purpose:\n- Get Instagram location/place detail info\n- Including name, address, coordinates, nearby places, etc.\n- Location ID can be obtained from search API (search_places) or post details\n### Parameters:\n- location_id: Location ID (numeric)\n- show_nearby: Whether to show nearby places (default true)\n### Return:\n- `data.native_location_data`: Location basic info\n    - `name`: Location name\n    - `address`: Address\n    - `city`: City\n    - `lat`: Latitude\n    - `lng`: Longitude\n    - `website`: Website\n    - `phone`: Phone\n    - `category`: Category\n    - `media_count`: Associated posts count\n- `data.ranked`: Top posts info\n- `data.recent`: Recent posts info\n- `data.nearby_locations`: Nearby locations list (when show_nearby=true)",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_location_info_api_v1_instagram_v3_get_location_info_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_location_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
