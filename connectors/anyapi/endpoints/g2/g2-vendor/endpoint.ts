// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI G2 Vendor",
        summary:
            "Fetch a G2 seller (vendor) page by slug or URL: average rating and total reviews across its products, product and category counts, headquarters, founding year, description and the products it sells.",
        description:
            "Fetch a G2 seller (vendor) page by slug or URL: average rating and total reviews across its products, product and category counts, headquarters, founding year, description and the products it sells.",
        docsUrl: "https://getanyapi.com/api/g2/vendor",
        categories: ["software-reviews"],
    },
    endpoint: "/g2.vendor",
    request: { method: "POST", path: "/v1/run/g2.vendor" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
