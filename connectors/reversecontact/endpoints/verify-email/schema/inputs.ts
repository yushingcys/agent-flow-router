import { z } from "zod";

/** POST /v2/contact/email/verify body (spec `ContactEmailVerifyBody`).
 *  `webhookUrl` is not carried: the engine polls. */
export const zVerifyEmailBody = z.object({
    email: z.string().email().describe("Email address to verify."),
}).strict();
