// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Affiliates",
        summary:
            "List the accounts affiliated with an organization's X (Twitter) account, as shown on its Affiliates tab, with each account's bio, follower counts and verification.",
        description:
            "List the accounts affiliated with an organization's X (Twitter) account, as shown on its Affiliates tab, with each account's bio, follower counts and verification. Follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/affiliates",
        categories: ["twitter"],
    },
    endpoint: "/twitter.affiliates",
    request: { method: "POST", path: "/v1/run/twitter.affiliates" },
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
