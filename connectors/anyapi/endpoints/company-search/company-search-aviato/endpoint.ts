// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - Aviato",
        summary:
            "Search Aviato's company database by name, headquarters location, industry and headcount, up to 250 companies per page for one flat price.",
        description:
            "Search Aviato's company database by name, headquarters location, industry and headcount, up to 250 companies per page for one flat price. Aviato allows 10 searches a minute and 300 an hour across all callers.",
        docsUrl: "https://getanyapi.com/api/company-search/aviato",
        categories: ["company-enrichment"],
        notes: [
            "Send at least one of: query, country, region, city, industries, minHeadcount, maxHeadcount.",
        ],
    },
    endpoint: "/company_search.aviato",
    request: { method: "POST", path: "/v1/run/company_search.aviato" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
            label: "request",
        },
    },
});
