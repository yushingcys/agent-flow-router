import { z } from "zod";
import { zCountryCode, zNextToken, zPerPage } from "../../../schema/common.ts";

/** GET /v1/business-units query. */
export const zFindQuery = z.object({
    domain: z.string().min(1).describe(
        "Exact base domain without a path, e.g. trustpilot.com.",
    ).optional(),
    category: z.string().min(1).describe(
        "Category id, e.g. book_store (from /categories).",
    ).optional(),
    countryCode: zCountryCode.describe("Two-letter country code, e.g. GB.")
        .optional(),
    perPage: zPerPage.describe("Results per page, 1-100.").optional(),
    nextToken: zNextToken.optional(),
}).strict();
