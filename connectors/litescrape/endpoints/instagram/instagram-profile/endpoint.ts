import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramProfileQuery } from "./schema/inputs.ts";

/** GET /instagram/profile - Get Instagram Profile. */
export default defineEndpoint({
    meta: {
        displayName: "Get Instagram Profile",
        summary: "Retrieve public Instagram profile data.",
        description: "Retrieve public Instagram profile data. Returns data.",
        docsUrl: "https://litescrape.com/docs/instagram-profile",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/profile" },
    input: { schema: { queryParams: zInstagramProfileQuery } },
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
            const hit = ["data"].some((key) => {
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
