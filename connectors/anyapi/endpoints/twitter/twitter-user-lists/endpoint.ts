// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Lists",
        summary:
            "Fetch the public X (Twitter) lists an account owns, or the lists it has been added to as a member, with cursor pagination.",
        description:
            "Fetch the public X (Twitter) lists an account owns, or the lists it has been added to as a member, with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/x-twitter/user-lists",
        categories: ["twitter"],
    },
    endpoint: "/twitter.user_lists",
    request: { method: "POST", path: "/v1/run/twitter.user_lists" },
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
