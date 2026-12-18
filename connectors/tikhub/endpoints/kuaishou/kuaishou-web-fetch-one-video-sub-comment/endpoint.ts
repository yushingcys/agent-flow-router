// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch video sub comments",
        summary: "Fetch video sub comments",
        description:
            "### Purpose:\n- Fetch single video comment data\n### Parameters:\n- photo_id: Photo ID\n- pcursor: Comment cursor, empty for the first request, and use the pcursor value in the returned response for subsequent requests.\n- root_comment_id: Root comment ID\n### Returns:\n- Comments data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_one_video_sub_comment_api_v1_kuaishou_web_fetch_one_video_sub_comment_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/fetch_one_video_sub_comment",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
