// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI 1688 Search",
        summary:
            "Search 1688.com, Alibaba's China wholesale marketplace, by keyword (English or Chinese) and get title, wholesale price in CNY, supplier, supplier years and repurchase rate for each offer in one nor...",
        description:
            "Search 1688.com, Alibaba's China wholesale marketplace, by keyword (English or Chinese) and get title, wholesale price in CNY, supplier, supplier years and repurchase rate for each offer in one normalized response.",
        docsUrl: "https://getanyapi.com/api/alibaba-1688/search",
        categories: ["1688"],
    },
    endpoint: "/alibaba_1688.search",
    request: { method: "POST", path: "/v1/run/alibaba_1688.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0024 },
            label: "request",
        },
    },
});
