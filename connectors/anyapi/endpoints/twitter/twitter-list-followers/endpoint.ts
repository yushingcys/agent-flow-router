// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter List Followers",
        summary:
            "Fetch the followers of a public X (Twitter) list by its numeric id, with cursor pagination.",
        description:
            "Fetch the followers of a public X (Twitter) list by its numeric id, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/list-followers",
        categories: ["twitter"],
    },
    endpoint: "/twitter.list_followers",
    request: { method: "POST", path: "/v1/run/twitter.list_followers" },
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
