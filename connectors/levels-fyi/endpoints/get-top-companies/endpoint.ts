import { defineEndpoint } from "@shared/core";
import { zJobFamilyPath } from "../../schema/common.ts";
import { zTopCompaniesQuery } from "./schema/inputs.ts";

/** GET /v1/api/benchmark/{jobFamilySlug}/top-companies - ranked by pay. */
export default defineEndpoint({
    meta: {
        displayName: "Get Top-Paying Companies",
        summary: "Rank the highest-paying companies for a role.",
        description:
            "List the companies that pay the most for one job family in " +
            "the chosen locations, ranked at the percentile you pick, " +
            "each with its p10 to p90 spread and sample size.",
        notes: [
            "60 requests per minute.",
        ],
    },
    request: {
        method: "GET",
        path: "/benchmark/{jobFamilySlug}/top-companies",
    },
    input: {
        schema: { pathParams: zJobFamilyPath, queryParams: zTopCompaniesQuery },
    },
});
