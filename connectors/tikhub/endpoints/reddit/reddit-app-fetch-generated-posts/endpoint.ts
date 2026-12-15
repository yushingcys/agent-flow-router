// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit Answers Generated Posts",
        summary: "Fetch Reddit Answers Generated Posts",
        description:
            '### Purpose:\n- Fetch lightweight post info used by the Reddit Answers "Generated for you" cards\n- More concise than fetch_post_details_batch, only includes id / title / score /\n  commentCount / createdAt / url / authorInfo / subreddit / media\n### Parameters:\n- post_ids: Post IDs comma-separated, e.g. "t3_XXXXXX,t3_YYYYYY", max 30\n- need_format: Whether to clean and format the data\n### Note:\n- **APP API ID format differs from Web API, requires type prefix**\n- Post ID prefix: t3_',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_generated_posts_api_v1_reddit_app_fetch_generated_posts_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_generated_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
