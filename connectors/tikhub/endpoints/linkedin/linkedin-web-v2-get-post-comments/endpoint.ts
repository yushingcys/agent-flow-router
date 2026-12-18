// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get post comments",
        summary: "Get post comments",
        description:
            "### Purpose:\n- Fetch comments of a post by its activity urn.\n\n### Parameters:\n- urn: Post activity urn (the numeric part of .../urn:li:activity:<urn>/).\n- sort_by: Most relevant (default) or Most recent.\n- page: Page number, starting at 1.\n- pagination_token: Token returned by the previous response.\n- share_urn: Optional share urn for shared posts.\n\n### Returns:\n- data: list of comments (commenter, text, time, pinned flag, replies, …);\n  pagination_token: token for the next page; total: number of items\n  returned.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_post_comments_api_v1_linkedin_web_v2_get_post_comments_get",
        categories: ["linkedin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/linkedin/web_v2/get_post_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
