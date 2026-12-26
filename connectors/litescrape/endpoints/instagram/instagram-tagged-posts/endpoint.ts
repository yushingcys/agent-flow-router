import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zInstagramTaggedPostsQuery } from "./schema/inputs.ts";

/** GET /instagram/tagged-posts - List Instagram Tagged Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List Instagram Tagged Posts",
        summary:
            "Find posts that tag an Instagram account on one public topic page.",
        description:
            "Find posts that tag an Instagram account on one public topic page. Each match includes the tagged account ID, author and publication time. Caption mentions alone do not count. Returns posts.",
        docsUrl: "https://litescrape.com/docs/instagram-tagged-posts",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/instagram/tagged-posts" },
    input: { schema: { queryParams: zInstagramTaggedPostsQuery } },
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
