// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get company's posts",
        summary: "Get company's posts",
        description:
            "### Purpose:\n- Fetch a company's posts by company URL.\n\n### Parameters:\n- url: Company URL.\n- start: Pagination offset — 0 for page 1, 50 for page 2, and so on.\n  **Use this parameter to paginate.**\n- pagination_token: Not supported; has no effect. Use `start` instead.\n- sort_by: top or recent.\n\n### Returns:\n- data: list of posts; paging: pagination info (count / start /\n  pagination_token). The `pagination_token` cannot be used for paging.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_company_posts_api_v1_linkedin_web_v2_get_company_posts_get",
        categories: ["linkedin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/linkedin/web_v2/get_company_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
