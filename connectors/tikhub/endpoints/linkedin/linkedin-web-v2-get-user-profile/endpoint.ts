// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get user profile",
        summary: "Get user profile",
        description:
            "### Purpose:\n- Fetch a LinkedIn member's public profile by URL.\n\n### Parameters:\n- url: Full profile URL (e.g. https://www.linkedin.com/in/williamhgates/).\n\n### Returns:\n- Public fields such as name, current company, about, location, follower\n  count, experience and education.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_user_profile_api_v1_linkedin_web_v2_get_user_profile_get",
        categories: ["linkedin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/linkedin/web_v2/get_user_profile",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
