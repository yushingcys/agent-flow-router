import { defineEndpoint } from "@shared/core";
import { zJobFamilyPath } from "../../schema/common.ts";
import { zByLevelQuery } from "./schema/inputs.ts";

/** GET /v1/api/benchmark/{jobFamilySlug}/by-level - one company's ladder. */
export default defineEndpoint({
    meta: {
        displayName: "Get Company Pay by Level",
        summary: "Get a company's base, stock and bonus for each of its own " +
            "levels.",
        description:
            "For one company and job family, get median base, stock, " +
            "bonus and total compensation for each of the company's " +
            "internal levels (Google L3, L4, L5), with the 25th and 75th " +
            "percentile and the sample size.",
        notes: [
            "Total compensation is measured across the cohort: it is not " +
            "the sum of the component medians.",
            "60 requests per minute.",
        ],
    },
    request: { method: "GET", path: "/benchmark/{jobFamilySlug}/by-level" },
    input: {
        schema: { pathParams: zJobFamilyPath, queryParams: zByLevelQuery },
    },
});
