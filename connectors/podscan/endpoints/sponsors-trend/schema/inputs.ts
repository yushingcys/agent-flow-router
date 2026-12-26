import { z } from "zod";
import { zSponsorId } from "../../../schema/common.ts";

/** GET /sponsors/{sponsor}/trend */
export const zPathParams = z.strictObject({
    sponsor: zSponsorId,
});

export const zQueryParams = z.strictObject({
    period: z.enum(["30d", "90d", "12m"]).describe(
        "30d is daily, 90d weekly, 12m monthly.",
    ).optional(),
});
