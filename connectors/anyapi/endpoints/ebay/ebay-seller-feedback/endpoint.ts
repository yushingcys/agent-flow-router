// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI eBay Seller Feedback",
        summary:
            "Read the feedback an eBay seller has received, newest first, 25 entries a page: each entry's rating, comment, who left it, when, and the item and price it was about, plus the seller's total feedbac...",
        description:
            "Read the feedback an eBay seller has received, newest first, 25 entries a page: each entry's rating, comment, who left it, when, and the item and price it was about, plus the seller's total feedback count, 1, 6 and 12-month rating counts and detailed seller ratings.",
        docsUrl: "https://getanyapi.com/api/ebay/seller-feedback",
        categories: ["ebay"],
    },
    endpoint: "/ebay.seller_feedback",
    request: { method: "POST", path: "/v1/run/ebay.seller_feedback" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
