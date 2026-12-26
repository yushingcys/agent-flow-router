import { z } from "zod";
import {
    zCabin,
    zDate,
    zIata,
    zPlaceTypes,
    zTripType,
} from "../../../schema/common.ts";

/** POST /v1/flight_schedule */
export const zBody = z.strictObject({
    origin: zIata.describe("Departure city or airport code."),
    destination: zIata.describe("Arrival city or airport code."),
    trip_type: zTripType.describe(
        "roundtrip needs return_date. oneway refuses it.",
    ),
    departure_date: zDate.describe("Departure date, YYYY-MM-DD."),
    return_date: zDate.describe("Return date, YYYY-MM-DD.").optional(),
    ...zPlaceTypes,
    cabin_class: zCabin.describe("Only this cabin (default all).").optional(),
    max_stops: z.number().int().min(0).max(3).describe(
        "Most stops in each direction.",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "Rows per page (default 50, max 200).",
    ).optional(),
    page_token: z.string().min(1).describe(
        "`pagination.next_page_token` from the previous page, with the same " +
            "request.",
    ).optional(),
});
