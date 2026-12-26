// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Domain Rank Overview",
        summary:
            "Get AnyAPI SEO domain ranking, organic traffic, and paid traffic metrics as normalized JSON.",
        description:
            "Get AnyAPI SEO domain ranking, organic traffic, and paid traffic metrics as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/domain-rank-overview",
        categories: ["seo"],
    },
    endpoint: "/seo.domain_rank_overview",
    request: { method: "POST", path: "/v1/run/seo.domain_rank_overview" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01455 },
            label: "request",
        },
    },
});
