import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zAmazonPageQuery } from "./schema/inputs.ts";

/** GET /amazon/page - Inspect Amazon Page. */
export default defineEndpoint({
    meta: {
        displayName: "Inspect Amazon Page",
        summary:
            "Inspect an Amazon product, search, seller, ranking, deal, or collection URL and get the matching public items.",
        description:
            "Inspect an Amazon product, search, seller, ranking, deal, or collection URL and get the matching public items. Returns products, reviews, deals, and seller.",
        docsUrl: "https://litescrape.com/docs/amazon-page",
        categories: ["amazon"],
    },
    request: { method: "GET", path: "/amazon/page" },
    input: { schema: { queryParams: zAmazonPageQuery } },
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
            const hit = ["products", "reviews", "deals", "seller"].some(
                (key) => {
                    const value = utils.json.optionalGet(
                        data.output,
                        "$." + key,
                    );
                    if (value === undefined || value === null) return false;
                    return typeof value === "object"
                        ? Object.keys(value).length > 0
                        : value !== "";
                },
            );
            const billed = utils.json.optionalGet(data.output, "$.billed");
            return { counts: { RESULT: hit && billed !== false ? 1 : 0 } };
        },
    },
});
