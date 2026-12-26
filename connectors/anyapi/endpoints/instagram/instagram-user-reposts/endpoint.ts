// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram User Reposts",
        summary:
            "List the posts a public Instagram account has reposted to its feed, with cursor pagination.",
        description:
            "List the posts a public Instagram account has reposted to its feed, with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/instagram/user-reposts",
        categories: ["instagram"],
    },
    endpoint: "/instagram.user_reposts",
    request: { method: "POST", path: "/v1/run/instagram.user_reposts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00105 },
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
