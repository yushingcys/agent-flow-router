import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFacebookFollowersQuery } from "./schema/inputs.ts";

/** GET /facebook/followers - List Facebook Followers. */
export default defineEndpoint({
    meta: {
        displayName: "List Facebook Followers",
        summary:
            "List up to 20 visible accounts from a public Facebook profile or Page's Followers or Following tab.",
        description:
            "List up to 20 visible accounts from a public Facebook profile or Page's Followers or Following tab. Returns accounts.",
        docsUrl: "https://litescrape.com/docs/facebook-followers",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/facebook/followers" },
    input: { schema: { queryParams: zFacebookFollowersQuery } },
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
            const hit = ["accounts"].some((key) => {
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
