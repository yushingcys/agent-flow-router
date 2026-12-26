// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Ahrefs Backlinks",
        summary:
            "Get the referring pages linking to a domain or URL, each with the source page, anchor text, linking domain rating, and page title.",
        description:
            "Get the referring pages linking to a domain or URL, each with the source page, anchor text, linking domain rating, and page title.",
        docsUrl: "https://getanyapi.com/api/ahrefs/backlinks",
        categories: ["seo"],
    },
    endpoint: "/ahrefs.backlinks",
    request: { method: "POST", path: "/v1/run/ahrefs.backlinks" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00519 },
            label: "request",
        },
    },
});
