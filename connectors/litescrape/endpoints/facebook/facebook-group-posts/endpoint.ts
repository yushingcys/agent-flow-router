import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookGroupPostsQuery } from "./schema/inputs.ts";

/** GET /facebook/group-posts - List Facebook Group Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Group Posts",
        summary:
            "Read up to ten pages of public Facebook group posts in the selected feed order.",
        description:
            "Read up to ten pages of public Facebook group posts in the selected feed order. Results include text, separately published shared captions, images and available reaction, comment, share and video view counts. Returns posts.",
        docsUrl: "https://litescrape.com/docs/facebook-group-posts",
        categories: ["facebook"],
        notes: ["Pass at least one of `group_id`, `url`."],
    },
    request: { method: "GET", path: "/facebook/group-posts" },
    input: { schema: { queryParams: zFacebookGroupPostsQuery } },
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
