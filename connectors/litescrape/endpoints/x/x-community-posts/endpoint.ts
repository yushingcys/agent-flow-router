import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zXCommunityPostsQuery } from "./schema/inputs.ts";

/** GET /x/community-posts - List X Community Posts. */
export default defineEndpoint({
    meta: {
        displayName: "List X Community Posts",
        summary:
            "Get the ranked public preview of posts from an X community by URL or ID. Choose latest to sort just those posts by creation time.",
        description:
            "Get the ranked public preview of posts from an X community by URL or ID. Choose latest to sort just those posts by creation time. The community's separate Latest feed is unavailable. Returns posts.",
        docsUrl: "https://litescrape.com/docs/x-community-posts",
        categories: ["twitter"],
    },
    request: { method: "GET", path: "/x/community-posts" },
    input: { schema: { queryParams: zXCommunityPostsQuery } },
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
