// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Get single video data V1",
        summary: "Get single video data V1",
        description:
            "### Purpose:\n- Fetch single video data, this interface does not support photo only posts.\n### Parameters:\n- share_text: Photo share link\n### Returns:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_one_video_api_v1_kuaishou_web_fetch_one_video_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/web/fetch_one_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
