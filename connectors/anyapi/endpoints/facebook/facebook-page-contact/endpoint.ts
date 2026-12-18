// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Facebook Page Contact Info",
        summary:
            "Look up a Facebook Page's public contact details (email, phone, website, and address) by page URL or ID.",
        description:
            "Look up a Facebook Page's public contact details (email, phone, website, and address) by page URL or ID.",
        docsUrl: "https://getanyapi.com/api/facebook/page-contact",
        categories: ["facebook"],
    },
    endpoint: "/facebook.page_contact",
    request: { method: "POST", path: "/v1/run/facebook.page_contact" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
