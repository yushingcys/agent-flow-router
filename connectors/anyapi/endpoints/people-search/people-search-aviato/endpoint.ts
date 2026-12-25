// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - Aviato",
        summary:
            "Search Aviato's people database by name, current title, current employer and location, up to 100 people per page for one flat price.",
        description:
            "Search Aviato's people database by name, current title, current employer and location, up to 100 people per page for one flat price. Each row carries the current role and employer; enrich a row with Person Enrichment - Aviato.",
        docsUrl: "https://getanyapi.com/api/people-search/aviato",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: fullName, currentTitle, currentCompanyName, country, region, city, currentCompanyLinkedinUrl.",
        ],
    },
    endpoint: "/people_search.aviato",
    request: { method: "POST", path: "/v1/run/people_search.aviato" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
            label: "request",
        },
    },
});
