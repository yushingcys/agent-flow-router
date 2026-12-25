// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI 1688 Product",
        summary:
            "Look up one 1688.com wholesale offer by id and get its CNY price, minimum order, stock, units sold, supplier, specifications and every variant with its own price and stock in one normalized response.",
        description:
            "Look up one 1688.com wholesale offer by id and get its CNY price, minimum order, stock, units sold, supplier, specifications and every variant with its own price and stock in one normalized response.",
        docsUrl: "https://getanyapi.com/api/alibaba-1688/product",
        categories: ["1688"],
    },
    endpoint: "/alibaba_1688.product",
    request: { method: "POST", path: "/v1/run/alibaba_1688.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0024 },
            label: "request",
        },
    },
});
