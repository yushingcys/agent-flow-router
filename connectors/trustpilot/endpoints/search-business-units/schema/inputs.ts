import { z } from "zod";
import { zCountryCode, zNextToken, zPerPage } from "../../../schema/common.ts";

/** GET /v1/business-units/search query. */
export const zSearchQuery = z.object({
    query: z.string().min(1).describe(
        "Business name or domain, whole or in part.",
    ),
    countryCode: zCountryCode.describe(
        "Two-letter code of the preferred country, e.g. GB.",
    ).optional(),
    perPage: zPerPage.describe("Results per page, 1-100 (vendor default 20).")
        .optional(),
    nextToken: zNextToken.optional(),
}).strict();
