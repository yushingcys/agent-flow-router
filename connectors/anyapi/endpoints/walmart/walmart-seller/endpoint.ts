// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Walmart Seller",
        summary:
            "Look up one Walmart Marketplace seller by its seller id and get the business name, registered name, about text, logo, the email, phone and address its storefront publishes, its rating and rating co...",
        description:
            "Look up one Walmart Marketplace seller by its seller id and get the business name, registered name, about text, logo, the email, phone and address its storefront publishes, its rating and rating count, in one normalized response.",
        docsUrl: "https://getanyapi.com/api/walmart/seller",
        categories: ["walmart"],
    },
    endpoint: "/walmart.seller",
    request: { method: "POST", path: "/v1/run/walmart.seller" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
