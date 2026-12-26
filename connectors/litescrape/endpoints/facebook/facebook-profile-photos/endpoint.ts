import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookProfilePhotosQuery } from "./schema/inputs.ts";

/** GET /facebook/profile-photos - List Facebook Profile Photos. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Profile Photos",
        summary: "List photos on a Facebook Page.",
        description: "List photos on a Facebook Page. Returns photos.",
        docsUrl: "https://litescrape.com/docs/facebook-profile-photos",
        categories: ["facebook"],
        notes: ["Pass at least one of `handle`, `url`."],
    },
    request: { method: "GET", path: "/facebook/profile-photos" },
    input: { schema: { queryParams: zFacebookProfilePhotosQuery } },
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
            const hit = ["photos"].some((key) => {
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
