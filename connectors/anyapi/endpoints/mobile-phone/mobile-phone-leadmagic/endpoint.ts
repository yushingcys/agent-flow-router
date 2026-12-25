// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Mobile Phone - LeadMagic",
        summary: "Find a person's mobile phone from a profile URL or email.",
        description:
            "Find a person's mobile phone from a profile URL or email. A no-match answer is a successful, billable result.",
        docsUrl: "https://getanyapi.com/api/mobile-phone/leadmagic",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: profileUrl, workEmail, personalEmail, email.",
        ],
    },
    endpoint: "/mobile_phone.leadmagic",
    request: { method: "POST", path: "/v1/run/mobile_phone.leadmagic" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.2016 },
            label: "request",
        },
    },
});
