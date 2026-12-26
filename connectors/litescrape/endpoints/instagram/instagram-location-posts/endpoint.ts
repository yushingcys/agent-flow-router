import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramLocationPostsQuery } from "./schema/inputs.ts";

/** GET /instagram/location-posts - List Instagram Location Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Location Posts",
        summary:
            "List the public Instagram posts shown for a place, including nearby venues or only the exact location.",
        description:
            "List the public Instagram posts shown for a place, including nearby venues or only the exact location. Filter by an explicitly tagged username or account ID. Returns posts.",
        docsUrl: "https://litescrape.com/docs/instagram-location-posts",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/location-posts" },
    input: { schema: { queryParams: zInstagramLocationPostsQuery } },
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
            const hit = ["posts"].some((key) => {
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
