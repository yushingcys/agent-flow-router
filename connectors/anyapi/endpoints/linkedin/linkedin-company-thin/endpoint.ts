// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Company (basic)",
        summary:
            "Basic company: name, description, employee count, industry, logo, website, tagline, plus follower count and founded year when available.",
        description:
            "Basic company: name, description, employee count, industry, logo, website, tagline, plus follower count and founded year when available. No office locations or funding data - for those use linkedin.company.",
        docsUrl: "https://getanyapi.com/api/linkedin/company-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.company_thin",
    request: { method: "POST", path: "/v1/run/linkedin.company_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00093 },
            label: "request",
        },
    },
});
