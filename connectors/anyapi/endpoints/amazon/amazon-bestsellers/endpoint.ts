// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Amazon Bestsellers",
        summary:
            "List the top-ranked products of any Amazon Best Sellers category (rank, title, price, and rating) in one normalized request.",
        description:
            "List the top-ranked products of any Amazon Best Sellers category (rank, title, price, and rating) in one normalized request.",
        docsUrl: "https://getanyapi.com/api/amazon/bestsellers",
        categories: ["amazon"],
    },
    endpoint: "/amazon.bestsellers",
    request: { method: "POST", path: "/v1/run/amazon.bestsellers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00105 },
            label: "request",
        },
    },
});
