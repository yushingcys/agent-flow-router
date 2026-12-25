// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI WeChat Article Search",
        summary:
            "Search WeChat Official Account articles by keyword, sorted by relevance, newest or most liked, optionally limited to a recent time window, one page at a time.",
        description:
            "Search WeChat Official Account articles by keyword, sorted by relevance, newest or most liked, optionally limited to a recent time window, one page at a time.",
        docsUrl: "https://getanyapi.com/api/wechat/search",
        categories: ["wechat"],
    },
    endpoint: "/wechat.search",
    request: { method: "POST", path: "/v1/run/wechat.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.012 },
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
