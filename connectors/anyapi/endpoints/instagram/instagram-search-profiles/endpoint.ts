// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Profile Search",
        summary:
            "Search public Instagram profiles by a bio or caption keyword through a web search index rather than Instagram's own user search.",
        description:
            "Search public Instagram profiles by a bio or caption keyword through a web search index rather than Instagram's own user search. Results are the profiles that index has found for the keyword, so coverage skews to accounts it has indexed. For Instagram's own user search use instagram.search.",
        docsUrl: "https://getanyapi.com/api/instagram/search-profiles",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_profiles",
    request: { method: "POST", path: "/v1/run/instagram.search_profiles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
