// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Post Search",
        summary:
            "Search public Bluesky posts by keyword, newest or top first: text, author, like, reply, repost and quote counts.",
        description:
            "Search public Bluesky posts by keyword, newest or top first: text, author, like, reply, repost and quote counts.",
        docsUrl: "https://getanyapi.com/api/bluesky/search",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.search",
    request: { method: "POST", path: "/v1/run/bluesky.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
