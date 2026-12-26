import { z } from "zod";
import {
    peopleFilterFields,
    zCursor,
    zPerPage,
} from "../../../schema/common.ts";

/** POST /v2/search/people body (spec `SearchPeopleBody`). */
export const zSearchPeopleBody = z.object({
    ...peopleFilterFields,
    cursor: zCursor.optional(),
    perPage: zPerPage.optional(),
}).strict();
