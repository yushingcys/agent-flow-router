import { z } from "zod";

/** `GET /v1.0/themes` query (2026-12-25). `type` is pinned by the endpoint. */
export const zThemesQuery = z.object({
    query: z.string().describe("Filter themes by name.").optional(),
    limit: z.number().int().min(1).max(50).describe("Themes per page.")
        .optional(),
    after: z.string().describe("nextCursor of the previous page.").optional(),
}).strict();
