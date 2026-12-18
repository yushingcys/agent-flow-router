// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Jobs (index)",
        summary: "Cheap job index: title, company, location, posted date, URL.",
        description:
            "Cheap job index: title, company, location, posted date, URL. No description, salary, applicant counts, or seniority - for those use linkedin.jobs.",
        docsUrl: "https://getanyapi.com/api/linkedin/jobs-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.jobs_thin",
    request: { method: "POST", path: "/v1/run/linkedin.jobs_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00066 },
            label: "request",
        },
    },
});
