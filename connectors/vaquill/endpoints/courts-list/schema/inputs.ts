import { z } from "zod";
import {
    zCourtInclude,
    zCourtLevel,
    zCourtState,
    zCourtSystem,
    zLimit,
    zOffset,
} from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/courts` query string. */
export const zCourtsListQuery = z.object({
    q: z.string().min(2).max(100).describe(
        "Words of a court's name, short name or citation abbreviation, " +
            "such as `ninth` or `5th Cir.`.",
    ).optional(),
    state: zCourtState.optional(),
    level: zCourtLevel.optional(),
    system: zCourtSystem.optional(),
    isActive: z.boolean().describe(
        "`true` for courts that still sit, `false` for courts that have " +
            "ended.",
    ).optional(),
    include: zCourtInclude.optional(),
    limit: zLimit.describe(
        "Rows per page, 1 to 100. The vendor default is 20.",
    ).optional(),
    offset: zOffset.optional(),
}).strict();
