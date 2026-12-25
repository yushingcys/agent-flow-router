// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Activity - ZeroBounce",
        summary:
            "Check whether an email address has shown recent activity across ZeroBounce's engagement network before you re-engage it.",
        description:
            "Check whether an email address has shown recent activity across ZeroBounce's engagement network before you re-engage it. A no-activity answer is a successful, billable result.",
        docsUrl:
            "https://getanyapi.com/api/email-verification/zerobounce-activity",
        categories: ["data-validation"],
    },
    endpoint: "/email_verification.zerobounce_activity",
    request: {
        method: "POST",
        path: "/v1/run/email_verification.zerobounce_activity",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0336 },
            label: "request",
        },
    },
});
