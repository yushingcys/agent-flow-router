import { defineEndpoint } from "@shared/core";
import { zJobFamilyPath } from "../../schema/common.ts";
import { zBenchmarkBody } from "./schema/inputs.ts";

/** POST /v1/api/benchmark/{jobFamilySlug} - percentiles per level. */
export default defineEndpoint({
    meta: {
        displayName: "Get Salary Benchmark",
        summary: "Get salary percentiles per level for a role, by location, " +
            "company and more.",
        description:
            "Benchmark one job family: p10 to p90 of the chosen figure " +
            "(total compensation, base salary, bonus, stock and more) for " +
            "each level, with sample sizes, over the locations, " +
            "companies, company sizes, funding stages and experience " +
            "range you pick.",
        notes: [
            "Which percentiles come back depends on the subscription " +
            "tier.",
            "60 requests per minute.",
        ],
    },
    request: { method: "POST", path: "/benchmark/{jobFamilySlug}" },
    input: { schema: { pathParams: zJobFamilyPath, body: zBenchmarkBody } },
});
