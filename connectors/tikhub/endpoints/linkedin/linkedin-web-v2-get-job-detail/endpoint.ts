// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Get job detail",
        summary: "Get job detail",
        description:
            "### Purpose:\n- Fetch a job posting by its URL.\n\n### Parameters:\n- url: Job URL, e.g. https://www.linkedin.com/jobs/view/3766410207/.\n- include_skills: Whether to include the required skills.\n- include_hiring_team: Whether to include hiring team information.\n\n### Returns:\n- data: job title, description, company profile, salary range, location,\n  skills and more.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/get_job_detail_api_v1_linkedin_web_v2_get_job_detail_get",
        categories: ["linkedin"],
    },
    request: { method: "GET", path: "/api/v1/linkedin/web_v2/get_job_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
