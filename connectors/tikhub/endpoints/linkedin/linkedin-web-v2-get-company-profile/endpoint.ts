// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get company profile",
        summary: "Get company profile",
        description:
            "### Purpose:\n- Fetch a company's profile by URL.\n\n### Parameters:\n- url: Full company URL (e.g. https://www.linkedin.com/company/microsoft/).\n\n### Returns:\n- Public fields such as company name, about, size, industry, headquarters,\n  follower count and affiliated pages.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_company_profile_api_v1_linkedin_web_v2_get_company_profile_get",
        categories: ["linkedin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/linkedin/web_v2/get_company_profile",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
