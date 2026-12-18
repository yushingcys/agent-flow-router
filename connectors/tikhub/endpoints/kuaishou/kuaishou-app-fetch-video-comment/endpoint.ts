// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Get single video comment data",
        summary: "Get single video comment data",
        description:
            "### Purpose:\n- Fetch single video comment data\n### Parameters:\n- photo_id: Photo ID\n    - Format note: Supports both pure digital version IDs and short string version (eID) IDs, both types can be mixed.\n- pcursor: Comment cursor, empty for the first request, and use the pcursor value in the returned response for subsequent requests.\n### Returns:\n- Comments data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_video_comment_api_v1_kuaishou_app_fetch_video_comment_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_video_comment",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
