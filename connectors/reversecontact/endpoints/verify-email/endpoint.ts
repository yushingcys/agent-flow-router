import { defineEndpoint, UsageModelKind } from "@shared/core";
import { taskLifecycle } from "../../lifecycle.ts";
import { zVerifyEmailBody } from "./schema/inputs.ts";

/** POST /v2/contact/email/verify - whether an address can receive mail. */
export default defineEndpoint({
    meta: {
        displayName: "Verify Email",
        summary: "Check whether an email address can receive mail.",
        description: "Check one email address and get a verdict at " +
            "data.result.status: valid, risky (may receive mail, for " +
            "example on a catch-all domain), invalid, or unknown " +
            "(inconclusive).",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/contact-email-verify",
        categories: ["data-validation"],
        notes: [
            "3 credits per verdict, an invalid address included; a check " +
            "that fails before its verdict is free.",
            "Usually under 15 seconds, but the vendor gives no upper " +
            "bound: it can take tens of minutes.",
        ],
    },
    request: { method: "POST", path: "/v2/contact/email/verify" },
    input: { schema: { body: zVerifyEmailBody } },
    lifecycle: taskLifecycle,
    timeouts: { runMs: 900_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "verdict",
            consumes: { credit: "default", amount: 3 },
        },
    },
});
