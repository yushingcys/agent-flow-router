// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Mobile Phone - AI Ark",
        summary:
            "Find a person's mobile phone from a LinkedIn URL or from a domain and full name.",
        description:
            "Find a person's mobile phone from a LinkedIn URL or from a domain and full name.",
        docsUrl: "https://getanyapi.com/api/mobile-phone/ai-ark",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: linkedinUrl, domain + fullName."],
    },
    endpoint: "/mobile_phone.ai_ark",
    request: { method: "POST", path: "/v1/run/mobile_phone.ai_ark" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.084 },
            label: "request",
        },
    },
});
