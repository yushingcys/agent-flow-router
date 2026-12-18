// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Get single video data V2",
        summary: "Get single video data V2",
        description:
            "### Purpose:\n- Kuaishou single video query API V2\n### Parameters:\n- photo_id: Photo ID, the photo ID can be extracted from the photo link\n### Returns:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_one_video_v2_api_v1_kuaishou_web_fetch_one_video_v2_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/web/fetch_one_video_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
