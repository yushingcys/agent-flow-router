// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Search Lists",
        summary:
            "Search public X (Twitter) lists by keyword, with cursor pagination: each match's name, description, owner, member count and follower count.",
        description:
            "Search public X (Twitter) lists by keyword, with cursor pagination: each match's name, description, owner, member count and follower count.",
        docsUrl: "https://getanyapi.com/api/x-twitter/search-lists",
        categories: ["twitter"],
    },
    endpoint: "/twitter.search_lists",
    request: { method: "POST", path: "/v1/run/twitter.search_lists" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00049 },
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
