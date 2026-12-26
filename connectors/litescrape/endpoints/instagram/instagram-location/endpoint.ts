import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramLocationQuery } from "./schema/inputs.ts";

/** GET /instagram/location - Get Instagram Location. */
export default defineEndpoint({
    meta: {
        displayName: "Get Instagram Location",
        summary:
            "Look up a public Instagram place, including its name, category, coordinates, post count and any published business details.",
        description:
            "Look up a public Instagram place, including its name, category, coordinates, post count and any published business details. Returns location.",
        docsUrl: "https://litescrape.com/docs/instagram-location",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/location" },
    input: { schema: { queryParams: zInstagramLocationQuery } },
    usage: {
        /** One Litescrape credit per call that returned a result group (the
         *  flat card cited in provider.ts). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "calls with results",
            description: "calls whose response carried a result group",
            consumes: { credit: "default", amount: 1 },
        },
        /** 1 when a documented result group is non-empty and the vendor's
         *  `billed` flag does not say the call was free. */
        evidence: ({ data, utils }) => {
            const hit = ["location"].some((key) => {
                const value = utils.json.optionalGet(data.output, "$." + key);
                if (value === undefined || value === null) return false;
                return typeof value === "object"
                    ? Object.keys(value).length > 0
                    : value !== "";
            });
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
