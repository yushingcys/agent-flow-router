// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Following IDs",
        summary:
            "List the numeric X user ids of the accounts followed by a public X (Twitter) account, by username: ids only, up to 5,000 per call, with cursor pagination.",
        description:
            "List the numeric X user ids of the accounts followed by a public X (Twitter) account, by username: ids only, up to 5,000 per call, with cursor pagination. For names and handles use twitter.following.",
        docsUrl: "https://getanyapi.com/api/x-twitter/following-ids",
        categories: ["twitter"],
    },
    endpoint: "/twitter.following_ids",
    request: { method: "POST", path: "/v1/run/twitter.following_ids" },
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
