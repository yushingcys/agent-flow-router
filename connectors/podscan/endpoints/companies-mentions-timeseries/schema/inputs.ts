import { z } from "zod";
import { zCompanyId } from "../../../schema/common.ts";

/** GET /companies/{company}/mentions/timeseries */
export const zPathParams = z.strictObject({
    company: zCompanyId,
});

export const zQueryParams = z.strictObject({
    from: z.string().describe(
        "Start (default 90 days ago). ISO 8601 date or time.",
    ).optional(),
    to: z.string().describe("End (default today). ISO 8601 date or time.")
        .optional(),
});
