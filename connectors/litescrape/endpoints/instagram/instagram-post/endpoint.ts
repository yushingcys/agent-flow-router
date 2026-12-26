import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramPostQuery } from "./schema/inputs.ts";

/** GET /instagram/post - Get Instagram Post. */
export default defineEndpoint({
    meta: {
        displayName: "Get Instagram Post",
        summary: "Retrieve public Instagram post data.",
        description: "Retrieve public Instagram post data. Returns data.",
        docsUrl: "https://litescrape.com/docs/instagram-post",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/post" },
    input: { schema: { queryParams: zInstagramPostQuery } },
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
