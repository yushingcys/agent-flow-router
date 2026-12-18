// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Scholar",
        summary:
            "Search Google Scholar for academic papers with title, authors, citation count, and PDF link.",
        description:
            "Search Google Scholar for academic papers with title, authors, citation count, and PDF link.",
        docsUrl: "https://getanyapi.com/api/google/scholar",
        categories: ["academic-search"],
    },
    endpoint: "/google.scholar",
    request: { method: "POST", path: "/v1/run/google.scholar" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
