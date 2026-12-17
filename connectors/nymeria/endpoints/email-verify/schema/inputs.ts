import { z } from "zod";

/** GET /v4/email/verify query parameters. */
export const zNymeriaEmailVerifyQueryParams = z.object({
    email: z.string().min(1).describe("The email address to verify."),
}).strict();
