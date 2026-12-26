// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Employees - Aviato",
        summary:
            "List the current and former employees of one company, 100 per page, with name, LinkedIn profile, title, department and start and end dates, from a domain, a LinkedIn company URL, or an Aviato compa...",
        description:
            "List the current and former employees of one company, 100 per page, with name, LinkedIn profile, title, department and start and end dates, from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl:
            "https://getanyapi.com/api/people-search/aviato-company-employees",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/people_search.aviato_company_employees",
    request: {
        method: "POST",
        path: "/v1/run/people_search.aviato_company_employees",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
            label: "request",
        },
    },
});
