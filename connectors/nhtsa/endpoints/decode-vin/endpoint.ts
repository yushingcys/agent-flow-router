import { defineEndpoint } from "@shared/core";
import { zDecodeVinPath, zDecodeVinQuery } from "./schema/inputs.ts";

/** GET https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/{vin} */
export default defineEndpoint({
    meta: {
        displayName: "Decode a VIN",
        summary:
            "Decode a VIN to the car's make, model, year, trim and engine.",
        description:
            "Decode a VIN (vehicle identification number) to the make, " +
            "model, year, trim, engine, plant and safety equipment the " +
            "maker reported to NHTSA. Fields NHTSA has no value for are left " +
            "out.",
        docsUrl: "https://vpic.nhtsa.dot.gov/api/",
        categories: ["government-data"],
        notes: [
            "A bad VIN still answers 200. Read ErrorCode (`0` is clean) and " +
            "ErrorText before trusting the result.",
            "This does not say whether the car has an open recall.",
        ],
    },
    endpoint: "/vin/{vin}",
    request: {
        method: "GET",
        baseUrl: "https://vpic.nhtsa.dot.gov",
        path: "/api/vehicles/DecodeVinValuesExtended/{vin}",
    },
    input: {
        schema: {
            pathParams: zDecodeVinPath,
            queryParams: zDecodeVinQuery.extend({
                format: zDecodeVinQuery.shape.format.default("json"),
            }),
        },
    },
    output: {
        /** Most of the ~150 fields are empty strings on any one car. */
        fromResponse: ({ data, utils }) => {
            const rows = utils.json.optionalGet(data.output, "$.Results");
            const row = Array.isArray(rows) ? rows[0] : undefined;
            if (row === null || typeof row !== "object" || Array.isArray(row)) {
                return data.output;
            }
            return Object.fromEntries(
                Object.entries(row).filter((e) => e[1] !== "" && e[1] !== null),
            );
        },
    },
});
