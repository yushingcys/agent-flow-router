// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Slickdeals Deal",
        summary:
            "Fetch one Slickdeals deal by URL and get title, price, list price, store, coupon code, score, views, comments, and description in one normalized response.",
        description:
            "Fetch one Slickdeals deal by URL and get title, price, list price, store, coupon code, score, views, comments, and description in one normalized response.",
        docsUrl: "https://getanyapi.com/api/slickdeals/deal",
        categories: ["slickdeals"],
    },
    endpoint: "/slickdeals.deal",
    request: { method: "POST", path: "/v1/run/slickdeals.deal" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00213 },
            label: "request",
        },
    },
});
