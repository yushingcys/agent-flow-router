// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Kuaishou batch video query API",
        summary: "Kuaishou batch video query API",
        description:
            "### Purpose:\n- Batch fetch multiple video data, supports up to 40 video IDs per request.\n- If this API continuously fails, you can try to use the more expensive V2 API for redundant requests.\n- The default charging standard for this API is: 40 * 0.001 = 0.04 USD/time.\n### Parameters:\n- photo_ids: Photo ID list, multiple IDs separated by commas, max 40 per request\n    - Format note: Supports both pure digital version IDs and short string version (eID) IDs, both types can be mixed.\n### Returns:\n- Video data list",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_videos_batch_api_v1_kuaishou_app_fetch_videos_batch_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/fetch_videos_batch" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.04 },
        },
    },
});
