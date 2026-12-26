import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

/** `POST /tools/verify` - one address or one domain. `check: "list"` is not
 *  offered: it is a job of a different shape, and one address a call is
 *  the same price. */
export const zVerifyBody = z.object({
    check: z.enum(["email", "domain"]).describe(
        "email checks one address; domain checks a domain's mail setup.",
    ),
    email: z.string().min(3).describe(
        "The address to check, with check: email.",
    ).optional(),
    domain: z.string().min(3).describe(
        "The domain to check, with check: domain.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Verify Email",
        summary:
            "Check whether an email address can receive mail, without sending any.",
        description: "Ask an address's own mail server whether the mailbox " +
            "exists, and get valid, invalid, accept_all or unknown with the " +
            "reasons. Or check a domain's mail provider, catch-all, SPF and " +
            "DMARC. No mail is sent. $0.0015 for a definite answer, $0.003 " +
            "when a catch-all domain was still resolved, $0.001 a domain.",
        docsUrl: "https://crawl4ai.com/tools/verify",
        categories: ["data-validation"],
        notes: [
            "accept_all means the domain accepts every name, so nobody can " +
            "prove the mailbox from outside; it and unknown are free.",
        ],
    },
    endpoint: "/web/verify",
    request: { method: "POST", path: "/tools/verify" },
    input: { schema: { body: zVerifyBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (data.input.body.check === "domain" ? 1 : 3),
                ),
            },
        }),
    },
});
