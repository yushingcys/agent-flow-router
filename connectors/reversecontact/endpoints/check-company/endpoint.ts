import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zCompanyRef } from "../../schema/common.ts";

/** POST /v2/fetch/companies/check - whether a company is saved, and how fresh. */
export default defineEndpoint({
    meta: {
        displayName: "Check Company Availability",
        summary: "Check whether a company is in saved data and when it was " +
            "last updated, free.",
        description:
            "Tell whether a company exists in Reverse Contact's saved " +
            "data and when it was last fetched, without returning the " +
            "profile. Use it to choose between /v2/fetch/companies and " +
            "/v2/fetch/companies/live.",
        docsUrl: "https://docs.reversecontact.com/endpoints/check-company",
        categories: ["company-enrichment", "linkedin"],
    },
    request: { method: "POST", path: "/v2/fetch/companies/check" },
    input: { schema: { body: zCompanyRef } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
