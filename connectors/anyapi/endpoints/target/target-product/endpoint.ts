// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Target Product",
        summary:
            "Fetch a Target.com product by URL and get title, price, brand, rating, description, and images in one normalized response.",
        description:
            "Fetch a Target.com product by URL and get title, price, brand, rating, description, and images in one normalized response.",
        docsUrl: "https://getanyapi.com/api/target/product",
        categories: ["target"],
    },
    endpoint: "/target.product",
    request: { method: "POST", path: "/v1/run/target.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
