import { z } from "zod";
import { zCourtId, zCursor, zLimit } from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/cases/changes` query string. */
export const zCasesChangesQuery = z.object({
    since: z.iso.datetime({ offset: true }).describe(
        "Only cases added or changed after this instant (ISO 8601 with a " +
            "time zone, such as `2026-11-01T00:00:00Z`). Keep it fixed while " +
            "paging.",
    ),
    courtId: zCourtId.describe(
        "Only this court, such as `US_FED_CA9`.",
    ).optional(),
    cursor: zCursor.optional(),
    limit: zLimit.optional(),
}).strict();
