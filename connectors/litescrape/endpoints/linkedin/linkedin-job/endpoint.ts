import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zLinkedinJobQuery } from "./schema/inputs.ts";

/** GET /linkedin/job - Get LinkedIn Job. */
export default defineEndpoint({
    meta: {
        displayName: "Get LinkedIn Job",
        summary:
            "Get a public LinkedIn job description, employment details, published salary, and applicant count.",
        description:
            "Get a public LinkedIn job description, employment details, published salary, and applicant count. Returns job.",
        docsUrl: "https://litescrape.com/docs/linkedin-job",
        categories: ["linkedin", "jobs"],
    },
    request: { method: "GET", path: "/linkedin/job" },
    input: { schema: { queryParams: zLinkedinJobQuery } },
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
            const hit = ["job"].some((key) => {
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
