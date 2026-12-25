import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /topic-collections */
export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).max(100).describe(
        "Collections to return (default 25, max 100).",
    ).optional(),
    page: zPage,
});
