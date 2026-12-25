// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Subscriptions",
        summary:
            "List the creators a public X (Twitter) account pays to subscribe to (X Subscriptions, formerly Super Follows), by username, with cursor pagination.",
        description:
            "List the creators a public X (Twitter) account pays to subscribe to (X Subscriptions, formerly Super Follows), by username, with cursor pagination. An account that subscribes to nobody returns an empty list.",
        docsUrl: "https://getanyapi.com/api/x-twitter/user-subscriptions",
        categories: ["twitter"],
    },
    endpoint: "/twitter.user_subscriptions",
    request: { method: "POST", path: "/v1/run/twitter.user_subscriptions" },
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
