// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub LinkedIn Web V2: Search jobs",
        summary: "Search jobs",
        description:
            "### Purpose:\n- Search jobs by keywords and filters.\n\n### Parameters:\n- keywords: Search keywords.\n- geo_code: LinkedIn geo code. Defaults to 92000000 (worldwide).\n- date_posted / sort_by: Posting-time filter and sort order.\n- experience_levels / company_ids / title_ids / onsite_remotes / functions /\n  industries / job_types: List filters — repeat the same parameter to pass\n  multiple values.\n- start: Pagination offset — 0 for page 1, 25 for page 2, and so on.\n\n### Returns:\n- data: list of jobs (company, title, location, salary, posted time, …);\n  total: total number of results.",
        docsUrl:
            "https://api.tikhub.io/#/LinkedIn-Web-V2-API/search_jobs_api_v1_linkedin_web_v2_search_jobs_get",
        categories: ["linkedin"],
    },
    request: { method: "GET", path: "/api/v1/linkedin/web_v2/search_jobs" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
