// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Articles",
        summary:
            "List the long-form X Articles an X (Twitter) account has published, newest first: each article's title, preview text and id with the post that published it and its engagement.",
        description:
            "List the long-form X Articles an X (Twitter) account has published, newest first: each article's title, preview text and id with the post that published it and its engagement. Follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/user-articles",
        categories: ["twitter"],
    },
    endpoint: "/twitter.user_articles",
    request: { method: "POST", path: "/v1/run/twitter.user_articles" },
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
