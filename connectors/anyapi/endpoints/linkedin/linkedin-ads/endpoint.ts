// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Ads Library",
        summary:
            "Search the LinkedIn Ad Library by search URL and list the matching ads (advertiser, creative text, format).",
        description:
            "Search the LinkedIn Ad Library by search URL and list the matching ads (advertiser, creative text, format).",
        docsUrl: "https://getanyapi.com/api/linkedin/ads",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.ads",
    request: { method: "POST", path: "/v1/run/linkedin.ads" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.00012 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00066 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { results: Math.min(data.input.body.limit ?? 21, 21) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    21,
                ),
            },
        }),
    },
});
