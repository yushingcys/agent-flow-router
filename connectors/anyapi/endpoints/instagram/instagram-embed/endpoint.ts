// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Profile Embed",
        summary:
            "Fetch the public embed HTML for an Instagram profile by handle.",
        description:
            "Fetch the public embed HTML for an Instagram profile by handle.",
        docsUrl: "https://getanyapi.com/api/instagram/embed",
        categories: ["instagram"],
    },
    endpoint: "/instagram.embed",
    request: { method: "POST", path: "/v1/run/instagram.embed" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
