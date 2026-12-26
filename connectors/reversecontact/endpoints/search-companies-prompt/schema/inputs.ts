import { z } from "zod";
import { zCursor, zPerPage } from "../../../schema/common.ts";

/** POST /v2/search/companies/prompt body (spec
 *  `SearchOrganizationsPromptBody`). */
export const zSearchCompaniesPromptBody = z.object({
    prompt: z.string().min(3).describe(
        "Plain-language description of the companies to find, in any " +
            "language, up to 1000 tokens.",
    ),
    cursor: zCursor.optional(),
    perPage: zPerPage.optional(),
}).strict();
