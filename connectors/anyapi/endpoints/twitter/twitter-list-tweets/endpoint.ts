// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter List Tweets",
        summary:
            "Fetch the timeline of a public X (Twitter) list by its numeric id: the newest posts from the list's members, with cursor pagination.",
        description:
            "Fetch the timeline of a public X (Twitter) list by its numeric id: the newest posts from the list's members, with cursor pagination. Each call returns one full page; follow nextCursor for more.",
        docsUrl: "https://getanyapi.com/api/x-twitter/list-tweets",
        categories: ["twitter"],
    },
    endpoint: "/twitter.list_tweets",
    request: { method: "POST", path: "/v1/run/twitter.list_tweets" },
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
