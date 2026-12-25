// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Reposts",
        summary:
            "Get the posts an X (Twitter) account reposted, newest repost first: each original post with its author, text, engagement and media, plus when the account reposted it.",
        description:
            "Get the posts an X (Twitter) account reposted, newest repost first: each original post with its author, text, engagement and media, plus when the account reposted it. Follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/user-reposts",
        categories: ["twitter"],
    },
    endpoint: "/twitter.user_reposts",
    request: { method: "POST", path: "/v1/run/twitter.user_reposts" },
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
