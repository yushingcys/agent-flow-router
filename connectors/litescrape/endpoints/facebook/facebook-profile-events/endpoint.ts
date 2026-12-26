import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookProfileEventsQuery } from "./schema/inputs.ts";

/** GET /facebook/profile-events - List Facebook Profile Events. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Profile Events",
        summary: "List events on a Facebook Page.",
        description: "List events on a Facebook Page. Returns events.",
        docsUrl: "https://litescrape.com/docs/facebook-profile-events",
        categories: ["facebook", "events"],
        notes: ["Pass at least one of `handle`, `url`."],
    },
    request: { method: "GET", path: "/facebook/profile-events" },
    input: { schema: { queryParams: zFacebookProfileEventsQuery } },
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
            const hit = ["events"].some((key) => {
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
