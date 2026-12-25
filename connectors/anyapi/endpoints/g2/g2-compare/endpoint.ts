// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI G2 Compare",
        summary:
            "Compare two software products side by side on G2, by slug or URL: rating, review count, entry price and plan, free trial, time to implement, return on investment, average discount, and what reviewe...",
        description:
            "Compare two software products side by side on G2, by slug or URL: rating, review count, entry price and plan, free trial, time to implement, return on investment, average discount, and what reviewers most like and dislike.",
        docsUrl: "https://getanyapi.com/api/g2/compare",
        categories: ["software-reviews"],
    },
    endpoint: "/g2.compare",
    request: { method: "POST", path: "/v1/run/g2.compare" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
