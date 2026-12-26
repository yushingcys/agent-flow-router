import { z } from "zod";
import { zCarPlace, zCurrency, zDateTime } from "../../../schema/common.ts";

/** POST /v1/car_search */
export const zBody = z.strictObject({
    pick_up: z.strictObject({ date_time: zDateTime, ...zCarPlace }).describe(
        "Where and when to collect the car. Name exactly one of " +
            "airport_code, place or geo.",
    ),
    drop_off: z.strictObject({ date_time: zDateTime.optional(), ...zCarPlace })
        .describe("Where to return it. Omit to return to the pick-up branch.")
        .optional(),
    drop_off_date_time: zDateTime.describe(
        "Return time. Needed when drop_off is omitted.",
    ).optional(),
    driver_age: z.number().int().min(18).max(99).describe(
        "Driver's age at pick-up.",
    ),
    residence_country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Driver's country of residence, 2 letters.",
    ),
    currency: zCurrency.describe("Price currency (default USD).").optional(),
    lang: z.string().describe(
        "Language tag for vehicle and branch text, like en.",
    ).optional(),
    max_results: z.number().int().min(1).max(500).describe(
        "Offers to return, cheapest first (default 50, max 500).",
    ).optional(),
});
