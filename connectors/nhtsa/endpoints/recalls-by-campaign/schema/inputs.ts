import { z } from "zod";

/** GET /recalls/campaignNumber query parameters. */
export const zRecallsByCampaignQuery = z.strictObject({
    campaignNumber: z.string().min(1).describe(
        "NHTSA campaign number, for example `26V782000` or `26V782`. The " +
            "maker's own recall number does not work here.",
    ),
});
