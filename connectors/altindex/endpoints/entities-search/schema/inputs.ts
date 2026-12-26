import { z } from "zod";

/** GET /entities/search */
export const zQueryParams = z.strictObject({
    query: z.string().max(200).describe(
        "Company name or ticker. Omit to list everything.",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "Rows per page (default 50, max 200).",
    ).optional(),
    offset: z.number().int().min(0).describe("Rows to skip. Page with `total`.")
        .optional(),
});
