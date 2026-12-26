import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramBasicProfileQuery } from "./schema/inputs.ts";

/** GET /instagram/basic-profile - Get Instagram Profile by ID. */
export default defineEndpoint({
    meta: {
        displayName: "Get Instagram Profile by ID",
        summary: "Get an Instagram profile by account ID.",
        description:
            "Get an Instagram profile by account ID. Returns the profile fields (username, counts, biography).",
        docsUrl: "https://litescrape.com/docs/instagram-basic-profile",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/basic-profile" },
    input: { schema: { queryParams: zInstagramBasicProfileQuery } },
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
            const hit = ["id"].some((key) => {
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
