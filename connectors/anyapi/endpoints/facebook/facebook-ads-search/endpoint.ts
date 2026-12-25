// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Ad Search",
        summary:
            "Search Facebook and Instagram ads in the Meta Ad Library by keyword: advertiser, ad text, call to action, platforms, and run dates.",
        description:
            "Search Facebook and Instagram ads in the Meta Ad Library by keyword: advertiser, ad text, call to action, platforms, and run dates.",
        docsUrl: "https://getanyapi.com/api/facebook/ads-search",
        categories: ["facebook"],
    },
    endpoint: "/facebook.ads_search",
    request: { method: "POST", path: "/v1/run/facebook.ads_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00067 },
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
