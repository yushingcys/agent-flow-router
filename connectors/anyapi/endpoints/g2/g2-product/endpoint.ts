// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI G2 Product",
        summary:
            "Fetch a G2 software product profile by slug or URL: name, seller, star rating, review count, categories and description.",
        description:
            "Fetch a G2 software product profile by slug or URL: name, seller, star rating, review count, categories and description.",
        docsUrl: "https://getanyapi.com/api/g2/product",
        categories: ["software-reviews"],
    },
    endpoint: "/g2.product",
    request: { method: "POST", path: "/v1/run/g2.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00197 },
            label: "request",
        },
    },
});
