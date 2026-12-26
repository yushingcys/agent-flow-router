import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/flight_price_advice */
export default defineEndpoint({
    meta: {
        displayName: "Advise Buy or Wait",
        summary:
            "Tell whether a fare is low, typical or high and whether to buy now " +
            "or wait.",
        description:
            "Compares a price with typical fares for similar flights and " +
            "forecasts it one and three days ahead with the chance of a rise or " +
            "fall.",
        categories: ["flights"],
        notes: [
            "Numbers exist mainly for one adult, non-stop, in USD. Other fares " +
            "answer 200 with a reason why no advice is available.",
        ],
    },
    request: { method: "POST", path: "/flight_price_advice" },
    input: { schema: { body: zBody } },
});
