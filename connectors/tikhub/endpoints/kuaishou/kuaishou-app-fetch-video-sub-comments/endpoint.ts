// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Video sub comments",
        summary: "Video sub comments",
        description:
            "### Purpose:\n- Fetch sub comments (replies) under a root comment, with cursor pagination.\n### Parameters:\n- photo_id: Photo ID\n- root_comment_id: Root comment ID\n- pcursor: Cursor, empty for first page\n- count: Page size, default 8, range 1-20\n### Returns:\n- Sub comments data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_video_sub_comments_api_v1_kuaishou_app_fetch_video_sub_comments_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_video_sub_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
