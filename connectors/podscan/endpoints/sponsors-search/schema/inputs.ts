import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /sponsors/search */
export const zQueryParams = z.strictObject({
    query: z.string().min(2).max(255).describe(
        "Brand name, 2 to 255 characters.",
    ),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page, up to 100.",
    ).optional(),
    page: zPage,
});
