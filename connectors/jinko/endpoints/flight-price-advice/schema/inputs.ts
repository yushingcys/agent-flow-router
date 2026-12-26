import { z } from "zod";
import { zCabin, zDate, zTripType } from "../../../schema/common.ts";

/** POST /v1/flight_price_advice */
export const zBody = z.strictObject({
    origin: z.string().regex(/^[A-Z]{3}$/).describe(
        "Departure code, upper case.",
    ),
    destination: z.string().regex(/^[A-Z]{3}$/).describe(
        "Arrival code, upper case.",
    ),
    departure_date: zDate.describe("Departure date, YYYY-MM-DD."),
    trip_type: zTripType.describe(
        "roundtrip needs return_date. oneway refuses it.",
    ),
    return_date: zDate.describe("Return date, YYYY-MM-DD.").optional(),
    stops: z.union([z.literal(0), z.literal(1), z.literal(2)]).describe(
        "Connections on the flight. Omit when unknown.",
    ).optional(),
    cabin_class: zCabin.describe("Cabin of the fare."),
    current_price: z.strictObject({
        value: z.number().int().min(1).describe(
            "Amount in minor units: 32000 is USD 320.00.",
        ),
        currency: z.string().regex(/^[A-Z]{3}$/),
        decimal_places: z.number().int().min(0),
    }).describe("One adult's total fare with tax, without extras."),
});
