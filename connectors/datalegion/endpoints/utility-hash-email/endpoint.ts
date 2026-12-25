import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/** POST /utility/hash/email (OpenAPI `EmailHashRequest`). */
export default defineEndpoint({
    meta: {
        displayName: "Hash Email",
        summary: "Normalize an email and return its hashes. Free.",
        description: "Normalize one email address and return its SHA-256, " +
            "SHA-1 and MD5 hashes, for matching records by hash instead of " +
            "by address (the enrich endpoints accept a hash as " +
            "`email_hash`).",
        docsUrl:
            "https://www.datalegion.ai/docs/api-reference/utility-hash-email",
        categories: ["data-processing"],
        notes: ["Limited to 100 emails per minute."],
    },
    request: { method: "POST", path: "/utility/hash/email" },
    input: {
        schema: {
            body: z.object({
                email: z.string().min(1).describe("Email address to hash."),
            }).strict(),
        },
    },
    usage: {
        model: { kind: UsageModelKind.FREE },
        // the provider's per-record quantities do not apply to a free call
        estimate: () => ({ counts: {} }),
        evidence: () => ({ counts: {} }),
    },
});
