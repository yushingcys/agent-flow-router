import { defineEndpoint } from "@shared/core";
import { zJobFamilyPath } from "../../schema/common.ts";
import { zSalaryRecordsBody } from "./schema/inputs.ts";

/** POST /v1/api/benchmark/{jobFamilySlug}/data - single records. */
export default defineEndpoint({
    meta: {
        displayName: "Get Salary Records",
        summary: "Get individual anonymized salary records for a role.",
        description:
            "Page through single compensation records for one job family, " +
            "each with company, title, level, location, years of " +
            "experience, offer date, base salary, stock, bonus, sign-on " +
            "and total compensation. Records are anonymized. For " +
            "percentiles use /benchmark/{jobFamilySlug}.",
        notes: [
            "Needs a raw-data subscription; without one the API answers " +
            "403.",
            "Records start at the plan's data-access date, echoed as " +
            "dataExportSince.",
            "20 requests per minute.",
        ],
    },
    request: { method: "POST", path: "/benchmark/{jobFamilySlug}/data" },
    input: { schema: { pathParams: zJobFamilyPath, body: zSalaryRecordsBody } },
});
