// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI WeChat Account Articles",
        summary:
            "List the articles a WeChat Official Account has published, newest first, one page at a time, by its original ID (gh_...) or WeChat ID.",
        description:
            "List the articles a WeChat Official Account has published, newest first, one page at a time, by its original ID (gh_...) or WeChat ID.",
        docsUrl: "https://getanyapi.com/api/wechat/account-articles",
        categories: ["wechat"],
    },
    endpoint: "/wechat.account_articles",
    request: { method: "POST", path: "/v1/run/wechat.account_articles" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.01 },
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
