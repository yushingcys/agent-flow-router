// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Workday Job",
        summary:
            "Fetch one job posting from a company's Workday careers site by its link: title, company, every location, employment type, posting date and the full description.",
        description:
            "Fetch one job posting from a company's Workday careers site by its link: title, company, every location, employment type, posting date and the full description.",
        docsUrl: "https://getanyapi.com/api/workday/job",
        categories: ["jobs"],
    },
    endpoint: "/workday.job",
    request: { method: "POST", path: "/v1/run/workday.job" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0004 },
            label: "request",
        },
    },
});
