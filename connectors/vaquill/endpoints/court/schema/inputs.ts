import { z } from "zod";
import { zCourtInclude } from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/courts/{court_id}` query string. */
export const zCourtQuery = z.object({
    include: zCourtInclude.optional(),
}).strict();
