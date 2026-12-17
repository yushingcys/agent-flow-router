import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zNymeriaEmailVerifyQueryParams } from "./schema/inputs.ts";

/** GET /v4/email/verify — verify whether an email address can receive mail. */
export default defineEndpoint({
    meta: {
        displayName: "Verify Email",
        summary:
            "Verify email deliverability (valid, invalid, catchall, disposable, or unknown) via live mail server checks.",
        description:
            "Check whether an email address can receive mail via DNS and SMTP " +
            "probing. Returns `result` (`valid`, `invalid`, `catchall`, " +
            "`disposable`, `unknown`), diagnostic `flags`, `suggested_correction`, " +
            "and `execution_time`. Consumes 1 credit when the check completes " +
            "(including `unknown`); errors cost 0 credits.",
        docsUrl: "https://www.nymeria.io/docs",
        categories: ["data-validation", "people-enrichment"],
    },
    request: { method: "GET", path: "/v4/email/verify" },
    input: { schema: { queryParams: zNymeriaEmailVerifyQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "email verification",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
