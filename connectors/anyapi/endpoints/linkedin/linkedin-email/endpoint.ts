// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Email Finder",
        summary:
            "Find the deliverability-validated work email behind a LinkedIn profile URL or public ID.",
        description:
            "Find the deliverability-validated work email behind a LinkedIn profile URL or public ID. Returns each discovered email with its deliverability, validation status, and quality score, plus the person's name and headline.",
        docsUrl: "https://getanyapi.com/api/linkedin/email",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.email",
    request: { method: "POST", path: "/v1/run/linkedin.email" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
