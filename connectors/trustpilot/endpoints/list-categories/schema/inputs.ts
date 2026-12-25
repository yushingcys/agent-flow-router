import { z } from "zod";
import { zCountryCode } from "../../../schema/common.ts";

/** GET /v1/categories query. */
export const zCategoriesQuery = z.object({
    countryCode: zCountryCode.describe("Two-letter country code, e.g. US.")
        .optional(),
    parentId: z.string().min(1).describe(
        "Only the subcategories of this category id, e.g. " +
            "restaurants_bars.",
    ).optional(),
}).strict();
