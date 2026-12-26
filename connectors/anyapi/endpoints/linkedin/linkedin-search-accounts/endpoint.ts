// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Sales Navigator Account Search",
        summary:
            "LinkedIn company search with Sales Navigator's account filters: one call returns a page of up to 25 companies matching filters on industry, headquarters location, headcount, and follower count, wit...",
        description:
            "LinkedIn company search with Sales Navigator's account filters: one call returns a page of up to 25 companies matching filters on industry, headquarters location, headcount, and follower count, with industries and headquarters locations to exclude. Each company comes with name, industry, size, description, and logo, and its url opens the company page and can be passed to linkedin.company for the full record. To search companies by keyword use linkedin.search_companies; to find people at matching companies use linkedin.search_leads.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-accounts",
        categories: ["linkedin"],
        notes: [
            "Send at least one of: industry, location, companyHeadcount, followers, excludeIndustries, excludeLocations.",
        ],
    },
    endpoint: "/linkedin.search_accounts",
    request: { method: "POST", path: "/v1/run/linkedin.search_accounts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.06 },
            label: "request",
        },
    },
});
