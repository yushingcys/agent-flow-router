import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/** POST /utility/validate body (OpenAPI `ValidationRequest`). */
const zValidateBody = z.object({
    email: z.string().describe(
        "Also returns email_check: whether the domain takes mail, and " +
            "whether it is disposable, free, a relay or a likely typo.",
    ).optional(),
    phone: z.string().optional(),
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    full_name: z.string().optional(),
    birth_date: z.string().optional(),
    social_url: z.string().optional(),
    address: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    school: z.string().optional(),
    company: z.string().optional(),
    domain: z.string().optional(),
    ticker_symbol: z.string().optional(),
    linkedin_company_url: z.string().optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Validate Identifiers",
        summary:
            "Check the format of person and company identifiers before a paid lookup. Free.",
        description: "Check any mix of person and company identifiers and " +
            "get errors (will not match), warnings (may match poorly) and " +
            "cleaned suggestions. An email also gets a check of its domain: " +
            "mail servers, disposable, free, relay, or a likely typo.",
        docsUrl:
            "https://www.datalegion.ai/docs/api-reference/utility-validate",
        categories: ["data-validation"],
        notes: [
            "The email check reads the domain only: it cannot tell whether " +
            "the mailbox exists.",
            "Limited to 100 validations per minute.",
        ],
    },
    request: { method: "POST", path: "/utility/validate" },
    input: { schema: { body: zValidateBody } },
    usage: {
        model: { kind: UsageModelKind.FREE },
        // the provider's per-record quantities do not apply to a free call
        estimate: () => ({ counts: {} }),
        evidence: () => ({ counts: {} }),
    },
});
