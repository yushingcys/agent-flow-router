import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zLinkedinCompanyQuery } from "./schema/inputs.ts";

/** GET /linkedin/company - Get LinkedIn Company. */
export default defineEndpoint({
    meta: {
        displayName: "Get LinkedIn Company",
        summary:
            "Read public company profiles with follower and employee counts, office locations, and similar companies.",
        description:
            "Read public company profiles with follower and employee counts, office locations, and similar companies. Returns the company fields (name, industry, size, headquarters, locations).",
        docsUrl: "https://litescrape.com/docs/linkedin-company",
        categories: ["linkedin", "company-enrichment"],
    },
    request: { method: "GET", path: "/linkedin/company" },
    input: { schema: { queryParams: zLinkedinCompanyQuery } },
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
            const hit = ["name"].some((key) => {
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
