// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Video detailsV1",
        summary: "Video detailsV1",
        description:
            "### Purpose:\n- Fetch single video data API V1.\n### Parameters:\n- photo_id: Photo ID, the photo ID can be extracted from the share link\n    - Format note: Supports both pure digital version IDs and short string version (eID) IDs, both types can be mixed.\n### Returns:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_one_video_v1_api_v1_kuaishou_app_fetch_one_video_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/fetch_one_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
