import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookProfileReelsQuery } from "./schema/inputs.ts";

/** GET /facebook/profile-reels - List Facebook Profile Reels. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Profile Reels",
        summary: "List Reels on a Facebook Page.",
        description: "List Reels on a Facebook Page. Returns reels.",
        docsUrl: "https://litescrape.com/docs/facebook-profile-reels",
        categories: ["facebook"],
        notes: ["Pass at least one of `handle`, `url`."],
    },
    request: { method: "GET", path: "/facebook/profile-reels" },
    input: { schema: { queryParams: zFacebookProfileReelsQuery } },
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
            const hit = ["reels"].some((key) => {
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
