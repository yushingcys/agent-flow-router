import { z } from "zod";

/** POST /v2/search/people/auto-completion-fields body (spec
 *  `SearchPeopleAutoCompletionBody`). */
export const zAutocompleteBody = z.object({
    field: z.enum([
        "skills",
        "languages",
        "positionTitle",
        "currentPositionTitle",
        "companyName",
        "currentCompanyName",
        "schoolName",
        "city",
        "region",
        "industry",
        "countryCode",
        "area",
    ]).describe("The filter to complete."),
    query: z.string().min(1).max(100).describe("What has been typed so far."),
    limit: z.number().int().min(1).max(25).describe(
        "Maximum values returned (vendor default 10).",
    ).optional(),
}).strict();
