// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter Community Moderators",
        summary:
            "Fetch the moderators of a public X (Twitter) community by its URL, with cursor pagination.",
        description:
            "Fetch the moderators of a public X (Twitter) community by its URL, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/community-moderators",
        categories: ["twitter"],
    },
    endpoint: "/twitter.community_moderators",
    request: { method: "POST", path: "/v1/run/twitter.community_moderators" },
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
