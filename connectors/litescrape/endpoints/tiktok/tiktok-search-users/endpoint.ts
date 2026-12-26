import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zTiktokSearchUsersQuery } from "./schema/inputs.ts";

/** GET /tiktok/search-users - Search TikTok Users. */
export default defineEndpoint({
    meta: {
        displayName: "Search TikTok Users",
        summary: "Search TikTok accounts by username or name.",
        description:
            "Search TikTok accounts by username or name. Returns users.",
        docsUrl: "https://litescrape.com/docs/tiktok-search-users",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/tiktok/search-users" },
    input: { schema: { queryParams: zTiktokSearchUsersQuery } },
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
            const hit = ["users"].some((key) => {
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
