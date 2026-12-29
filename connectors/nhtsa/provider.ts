import { defineProvider, UsageModelKind } from "@shared/core";
import { z } from "zod";

/**
 * NHTSA (nhtsa.gov) - the US road safety agency's public data: safety
 * recalls by vehicle or campaign, the names it files vehicles under, and
 * VIN decoding (vPIC). Keyless and free, synchronous GETs.
 *
 * Docs: https://www.nhtsa.gov/nhtsa-datasets-and-apis and
 * https://vpic.nhtsa.dot.gov/api/ (read 2026-12-29).
 *
 * Not exposed: whether one VIN still has an open recall. NHTSA offers that
 * only on its own website, not in the public API.
 */
export default defineProvider({
    name: "nhtsa",
    meta: {
        displayName: "NHTSA",
        summary:
            "Official US car safety recalls, plus VIN decoding, from the " +
            "National Highway Traffic Safety Administration.",
        description:
            "Public data from the US National Highway Traffic Safety " +
            "Administration: safety recalls by make, model and year or by " +
            "campaign number, with the defect, the risk, the remedy and " +
            "when parts are expected, and VIN decoding to the exact model, " +
            "trim and engine. Free.",
        homepageUrl: "https://www.nhtsa.gov",
        docsUrl: "https://www.nhtsa.gov/nhtsa-datasets-and-apis",
        categories: ["government-data"],
        notes: [
            "A recall covers some vehicles of a model, not always all of " +
            "them. Only the VIN lookup at https://www.nhtsa.gov/recalls or " +
            "the dealer can confirm that one car is included or repaired.",
        ],
    },
    auth: {
        credentials: z.object({}),
        inject: ({ data }) => data.request,
    },
    request: { baseUrl: "https://api.nhtsa.gov" },
    timeouts: { requestMs: 30_000, runMs: 30_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    output: {
        fromError: ({ data, utils }) => {
            const text = [
                utils.json.optionalGet(data.output, "$.message"),
                utils.json.optionalGet(data.output, "$.Message"),
                data.output,
            ].find((v) => typeof v === "string" && v !== "");
            return {
                message: typeof text === "string"
                    ? text.slice(0, 500)
                    : "NHTSA API error",
                raw: data.output,
            };
        },
    },
});
