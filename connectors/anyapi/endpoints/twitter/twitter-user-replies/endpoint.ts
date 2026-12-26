// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Replies",
        summary:
            "Get the replies an X (Twitter) account wrote to other posts, newest first, with engagement, the conversation each belongs to, and cursor pagination.",
        description:
            "Get the replies an X (Twitter) account wrote to other posts, newest first, with engagement, the conversation each belongs to, and cursor pagination. Only replies are returned: the account's standalone posts and the posts it answered are left out.",
        docsUrl: "https://getanyapi.com/api/x-twitter/user-replies",
        categories: ["twitter"],
    },
    endpoint: "/twitter.user_replies",
    request: { method: "POST", path: "/v1/run/twitter.user_replies" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00045 },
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
