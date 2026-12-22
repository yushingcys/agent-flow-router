import { z } from "zod";

/** The place object shared by /v1/places/search and /v1/hotels/search. The
 *  vendor's bare-string form is deprecated and left out. */
export const zParallelLocation = z.union([
    z.strictObject({
        country_code: z.string().regex(/^[A-Za-z]{2}$/).describe(
            "ISO 3166-1 alpha-2 country code, e.g. 'US'.",
        ),
        near: z.string().min(2).max(200).describe(
            "A city, neighborhood, postal code, street address or landmark " +
                "in that country.",
        ),
    }),
    z.strictObject({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
    }),
]);
