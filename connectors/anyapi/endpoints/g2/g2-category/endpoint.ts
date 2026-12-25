// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI G2 Category",
        summary:
            "List the software products in a G2 category, by category slug or URL, in G2's default ranking: each product's rating, review count and seller.",
        description:
            "List the software products in a G2 category, by category slug or URL, in G2's default ranking: each product's rating, review count and seller. Page with cursor.",
        docsUrl: "https://getanyapi.com/api/g2/category",
        categories: ["software-reviews"],
    },
    endpoint: "/g2.category",
    request: { method: "POST", path: "/v1/run/g2.category" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00197 },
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
