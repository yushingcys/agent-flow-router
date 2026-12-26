import { z } from "zod";
import {
    zDate,
    zFareOptions,
    zIata,
    zLegFilters,
    zPlaceTypes,
} from "../../../schema/common.ts";

/** POST /v1/price_monitoring */
export const zBody = z.strictObject({
    origin: zIata.describe("Departure city or airport code."),
    destination: zIata.describe("Arrival city or airport code."),
    departure_date: zDate.describe("Departure date, YYYY-MM-DD."),
    return_date: zDate.describe("Return date, YYYY-MM-DD, for a round trip.")
        .optional(),
    ...zPlaceTypes,
    ...zFareOptions,
    ...zLegFilters,
});
