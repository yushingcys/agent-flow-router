import { z } from "zod";
import { peopleFilterFields } from "../../../schema/common.ts";

/** POST /v2/search/people/count body (spec `SearchPeopleCountBody`). */
export const zSearchPeopleCountBody = z.object(peopleFilterFields).strict();
