// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit Answers Generated Comments",
        summary: "Fetch Reddit Answers Generated Comments",
        description:
            '### Purpose:\n- Fetch lightweight comment info used by Reddit Answers "Generated for you" cards\n- Returns: id / createdAt / score / authorInfo / postInfo / permalink\n### Parameters:\n- comment_ids: Comment IDs comma-separated, e.g. "t1_XXXXXX,t1_YYYYYY", max 30\n- need_format: Whether to clean and format the data\n### Note:\n- **APP API ID format differs from Web API, requires type prefix**\n- Comment ID prefix: t1_',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_generated_comments_api_v1_reddit_app_fetch_generated_comments_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_generated_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
