// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Reddit APP: Fetch Reddit APP Post Comments",
        summary: "Fetch Reddit APP Post Comments",
        description:
            '### Purpose:\n- Fetch comments under a specified Reddit APP post\n### Parameters:\n- post_id: Post ID, format like "t3_XXXXXX"\n- sort_type: Sort method, supports HOT, NEW, TOP, BEST, CONTROVERSIAL\n- after: Pagination parameter for fetching the next page, can be found in the last comment node in commentForest, e.g., $.data.postInfoById.commentForest.trees[-1].more.cursor\n### Returns:\n- JSON data of comments under the specified post\n### Note:\n- **APP API ID format differs from Web API, requires type prefix**\n- Post ID prefix: t3_ (e.g., t3_1ojnvca)',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_post_comments_api_v1_reddit_app_fetch_post_comments_get",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/api/v1/reddit/app/fetch_post_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
