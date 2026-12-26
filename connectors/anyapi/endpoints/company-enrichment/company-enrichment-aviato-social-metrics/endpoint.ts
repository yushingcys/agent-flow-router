// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Social Metrics - Aviato",
        summary:
            "Get one company's LinkedIn, X (Twitter) and Facebook following, its weekly to yearly follower growth and the follower history behind it from a domain, a LinkedIn company URL, or an Aviato company id.",
        description:
            "Get one company's LinkedIn, X (Twitter) and Facebook following, its weekly to yearly follower growth and the follower history behind it from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl:
            "https://getanyapi.com/api/company-enrichment/aviato-social-metrics",
        categories: ["company-enrichment"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato_social_metrics",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.aviato_social_metrics",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.06 },
            label: "request",
        },
    },
});
