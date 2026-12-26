import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramSearchProfilesQuery } from "./schema/inputs.ts";

/** GET /instagram/search-profiles - Search Instagram Profiles. */
export default defineEndpoint({
    meta: {
        displayName: "Search Instagram Profiles",
        summary:
            "Find public post authors whose username or display name contains your query on one Instagram topic page.",
        description:
            "Find public post authors whose username or display name contains your query on one Instagram topic page. Each match includes the account ID, profile URL and an example post. Returns profiles.",
        docsUrl: "https://litescrape.com/docs/instagram-search-profiles",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/search-profiles" },
    input: { schema: { queryParams: zInstagramSearchProfilesQuery } },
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
