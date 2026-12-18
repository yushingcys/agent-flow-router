// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get post or article detail",
        summary: "Get post or article detail",
        description:
            "### Purpose:\n- Fetch a post or an article by URL.\n\n### Parameters:\n- url: Full post or article URL (both /posts/... and /pulse/... are\n  supported).\n\n### Returns:\n- Fields such as body text, author, posted time, hashtags, images / video\n  and engagement counts.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_post_detail_api_v1_linkedin_web_v2_get_post_detail_get",
        categories: ["linkedin"],
    },
    request: { method: "GET", path: "/api/v1/linkedin/web_v2/get_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
