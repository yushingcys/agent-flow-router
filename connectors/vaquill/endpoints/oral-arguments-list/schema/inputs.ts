import { z } from "zod";
import {
    zCourtId,
    zDateFrom,
    zDateTo,
    zDocketId,
    zLimit,
    zOffset,
} from "../../../schema/case-law.ts";

/** Faithful mirror of the `/us/oral-arguments/list` query string. */
export const zOralArgumentsListQuery = z.object({
    courtId: zCourtId.describe(
        "Only this court, such as `US_FED_CA9`.",
    ).optional(),
    docketId: zDocketId.describe(
        "Only the oral arguments of this docket.",
    ).optional(),
    dateFrom: zDateFrom.describe(
        "Earliest argument date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    dateTo: zDateTo.describe(
        "Latest argument date, inclusive (`YYYY-MM-DD`).",
    ).optional(),
    limit: zLimit.optional(),
    offset: zOffset.optional(),
}).strict();
