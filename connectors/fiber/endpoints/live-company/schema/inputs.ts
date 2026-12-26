import { z } from "zod";

/** POST /v1/linkedin-live-fetch/company/single body (spec
 *  `companyLiveEnrich`). */
export const zLiveCompanyBody = z.object({
    type: z.enum(["slug", "orgId", "liUrl"]).describe(
        "Which kind of identifier value is.",
    ),
    value: z.string().min(1).describe(
        "LinkedIn slug (microsoft), numeric organization id (1441), " +
            "or company URL, matching type.",
    ),
    getHistoricalHeadcount: z.boolean().describe(
        "Also return total headcount over time and recent growth. No " +
            "extra cost, but slower.",
    ).optional(),
}).strict();
