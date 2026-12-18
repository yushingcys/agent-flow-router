// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch single video by URL",
        summary: "Fetch single video by URL",
        description:
            "### Purpose:\n- Fetch single video by URL\n### Parameters:\n- url: Photo URL\n### Returns:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_one_video_by_url_api_v1_kuaishou_web_fetch_one_video_by_url_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/fetch_one_video_by_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
