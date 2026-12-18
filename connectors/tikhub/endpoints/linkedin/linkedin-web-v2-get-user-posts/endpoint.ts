// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get user's posts",
        summary: "Get user's posts",
        description:
            "### Purpose:\n- Fetch a member's posts, commented posts, or reacted posts by profile URL.\n- Always returns the 50 most recent items; pagination is not supported.\n\n### Parameters:\n- url: Profile URL.\n- type: posts / comments / reactions. Defaults to posts.\n- start: Not supported by this endpoint; has no effect.\n- pagination_token: Not supported by this endpoint; has no effect.\n\n### Returns:\n- data: list of posts (up to 50); paging: pagination info (count / start /\n  pagination_token). The `pagination_token` cannot be used for paging.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_user_posts_api_v1_linkedin_web_v2_get_user_posts_get",
        categories: ["linkedin"],
    },
    request: { method: "GET", path: "/api/v1/linkedin/web_v2/get_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
