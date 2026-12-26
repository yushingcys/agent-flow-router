// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI AliExpress Store",
        summary:
            "Look up one AliExpress store by its store number and get its name, seller id, logo, followers, opening date, country, positive review share and items sold, in one normalized response.",
        description:
            "Look up one AliExpress store by its store number and get its name, seller id, logo, followers, opening date, country, positive review share and items sold, in one normalized response.",
        docsUrl: "https://getanyapi.com/api/aliexpress/store",
        categories: ["aliexpress"],
    },
    endpoint: "/aliexpress.store",
    request: { method: "POST", path: "/v1/run/aliexpress.store" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
