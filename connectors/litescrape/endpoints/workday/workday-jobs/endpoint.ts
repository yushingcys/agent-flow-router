import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zWorkdayJobsQuery } from "./schema/inputs.ts";

/** GET /workday/jobs - Search Workday Jobs. */
export default defineEndpoint({
    meta: {
        displayName: "Search Workday Jobs",
        summary:
            "Search an employer's Workday career board with result totals and pagination.",
        description:
            "Search an employer's Workday career board with result totals and pagination. Returns jobs.",
        docsUrl: "https://litescrape.com/docs/workday-jobs",
        categories: ["jobs"],
    },
    request: { method: "GET", path: "/workday/jobs" },
    input: { schema: { queryParams: zWorkdayJobsQuery } },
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
            const hit = ["jobs"].some((key) => {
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
