import { defineEndpoint } from "@shared/core";
import { zRecallsByVehicleQuery } from "./schema/inputs.ts";

/** GET /recalls/recallsByVehicle */
export default defineEndpoint({
    meta: {
        displayName: "Car Recalls by Vehicle",
        summary: "Look up US safety recalls for a car by make, model and year.",
        description:
            "Look up US safety recalls for a car, truck or motorcycle by " +
            "make, model and model year. Each recall has the defect, the " +
            "risk, the remedy and when parts are expected, the campaign " +
            "number, and whether NHTSA says to stop driving it (`parkIt`) " +
            "or to park it outside (`parkOutSide`).",
        docsUrl: "https://www.nhtsa.gov/nhtsa-datasets-and-apis",
        categories: ["government-data"],
        notes: [
            "NHTSA answers HTTP 400 with an empty list both when a vehicle " +
            "has no recalls and when the name is not one it uses. Check the " +
            "name with `nhtsa#recalls/models` before saying there are none.",
            "ReportReceivedDate is DD/MM/YYYY.",
        ],
    },
    endpoint: "/recalls/by-vehicle",
    request: { method: "GET", path: "/recalls/recallsByVehicle" },
    input: { schema: { queryParams: zRecallsByVehicleQuery } },
    output: {
        /** The vendor's text on an empty 400 is "Results returned
         *  successfully", which would read as an all-clear. */
        fromError: ({ data, utils }) => {
            const count = utils.json.optionalGet(data.output, "$.Count");
            const text = utils.json.optionalGet(data.output, "$.message");
            return {
                message: count === 0
                    ? "NHTSA has no recalls under this exact make, model and " +
                        "year. The name may be wrong, so this does not prove " +
                        "the car has none: list the names NHTSA uses with " +
                        "nhtsa#recalls/models."
                    : typeof text === "string" && text !== ""
                    ? text.slice(0, 500)
                    : "NHTSA API error",
                raw: data.output,
            };
        },
    },
});
