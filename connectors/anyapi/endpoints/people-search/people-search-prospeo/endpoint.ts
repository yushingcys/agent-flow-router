// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - Prospeo",
        summary:
            "Prospect Prospeo's contact database by job title, department, seniority, experience, location and any company firmographic.",
        description:
            "Prospect Prospeo's contact database by job title, department, seniority, experience, location and any company firmographic. One flat price per page of 25.",
        docsUrl: "https://getanyapi.com/api/people-search/prospeo",
        categories: ["people-enrichment"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/people_search.prospeo",
    request: { method: "POST", path: "/v1/run/people_search.prospeo" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.066 },
            label: "request",
        },
    },
});
