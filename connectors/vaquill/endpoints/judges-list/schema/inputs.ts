import { z } from "zod";
import {
    zCourtId,
    zCursor,
    zLimit,
    zOffset,
} from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/judges` query string. */
export const zJudgesListQuery = z.object({
    name: z.string().min(2).max(100).describe(
        "Words of the judge's name, such as `Sotomayor`.",
    ).optional(),
    courtId: zCourtId.describe(
        "Only judges who sit or have sat on this court.",
    ).optional(),
    active: z.boolean().describe(
        "`true` for judges who hold a seat with no end date, `false` for " +
            "those who do not. With `courtId`, only seats on that court count.",
    ).optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
    cursor: zCursor.optional(),
}).strict();
