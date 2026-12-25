// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin User Search",
        summary:
            "Search Douyin accounts by keyword and return each account's sec_user_id, followers, likes and post count.",
        description:
            "Search Douyin accounts by keyword and return each account's sec_user_id, followers, likes and post count.",
        docsUrl: "https://getanyapi.com/api/douyin/search-users",
        categories: ["douyin"],
    },
    endpoint: "/douyin.search_users",
    request: { method: "POST", path: "/v1/run/douyin.search_users" },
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
