// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Company Ads",
        summary:
            "Get the Facebook and Instagram ads a company is running, from the Meta Ad Library by page ID or company name: ad text, format, platforms, and run dates.",
        description:
            "Get the Facebook and Instagram ads a company is running, from the Meta Ad Library by page ID or company name: ad text, format, platforms, and run dates.",
        docsUrl: "https://getanyapi.com/api/facebook/company-ads",
        categories: ["facebook"],
        notes: ["Send at least one of: pageId, companyName."],
    },
    endpoint: "/facebook.company_ads",
    request: { method: "POST", path: "/v1/run/facebook.company_ads" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00077 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
