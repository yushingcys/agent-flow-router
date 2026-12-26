import { z } from "zod";
import {
    zCursor,
    zPerPage,
    zPersonId,
    zPersonUrl,
} from "../../../schema/common.ts";

const page = { cursor: zCursor.optional(), perPage: zPerPage };

/** POST /v2/search/people/lookalike body (spec `SearchPeopleLookalikeBody`):
 *  exactly one seed. `perPage` is required on both arms, since it caps the
 *  bill (the vendor's own default is 25). */
export const zSearchPeopleLookalikeBody = z.union([
    z.object({ url: zPersonUrl, ...page }).strict(),
    z.object({ id: zPersonId, ...page }).strict(),
]).describe("Exactly one seed: url or id.");
