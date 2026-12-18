// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Glassdoor Jobs",
        summary:
            "Search Glassdoor job listings by keyword and location, or scrape any Glassdoor company or job search page URL - up to 20 normalized job records per request.",
        description:
            "Search Glassdoor job listings by keyword and location, or scrape any Glassdoor company or job search page URL - up to 20 normalized job records per request.",
        docsUrl: "https://getanyapi.com/api/glassdoor/jobs",
        categories: ["jobs"],
        notes: ["Send at least one of: query, url."],
    },
    endpoint: "/glassdoor.jobs",
    request: { method: "POST", path: "/v1/run/glassdoor.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.007 },
            label: "request",
        },
    },
});
