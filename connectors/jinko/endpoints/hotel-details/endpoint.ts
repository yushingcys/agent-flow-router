import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /v1/hotel_details/{hotel_id} */
export default defineEndpoint({
    meta: {
        displayName: "Get Hotel Details",
        summary:
            "Get a hotel's description, facilities, policies, photos and room " +
            "types.",
        description: "Everything about one property except live prices.",
        categories: ["hotels"],
    },
    request: { method: "GET", path: "/hotel_details/{hotel_id}" },
    input: { schema: { pathParams: zPathParams } },
});
