import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookSearchProfilesQuery } from "./schema/inputs.ts";

/** GET /facebook/search-profiles - Search Facebook Profiles. */
export default defineEndpoint({
    meta: {
        displayName: "Search Facebook Profiles",
        summary: "Search public Facebook profiles by name.",
        description:
            "Search public Facebook profiles by name. Returns profiles.",
        docsUrl: "https://litescrape.com/docs/facebook-search-profiles",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/search-profiles" },
    input: { schema: { queryParams: zFacebookSearchProfilesQuery } },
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
            const hit = ["profiles"].some((key) => {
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
