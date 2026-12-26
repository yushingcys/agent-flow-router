import { z } from "zod";
import { zCursor, zPerPage } from "../../../schema/common.ts";

/** POST /v2/search/people/prompt body (spec `SearchPeoplePromptBody`). */
export const zSearchPeoplePromptBody = z.object({
    prompt: z.string().min(3).describe(
        "Plain-language description of the people to find, in any " +
            "language, up to 1000 tokens, e.g. VP Sales in Paris at " +
            "software companies with 50 to 200 employees.",
    ),
    cursor: zCursor.optional(),
    perPage: zPerPage.optional(),
}).strict();
