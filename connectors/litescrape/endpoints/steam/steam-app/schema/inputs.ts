import { z } from "zod";

/** GET /steam/app query (https://litescrape.com/docs/steam-app, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zSteamAppQuery = z.object({
    app_id: z.number().int().min(1).describe("Numeric Steam app ID."),
    country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country code for prices and availability. Default 'US'.",
    ).optional(),
    language: z.string().regex(/^[a-z]{2,30}$/).describe(
        "Steam language name, such as english, german, or french. Default 'english'.",
    ).optional(),
}).strict();
