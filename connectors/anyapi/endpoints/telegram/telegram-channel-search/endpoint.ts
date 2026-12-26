// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Telegram Channel Search",
        summary:
            "Search one public Telegram channel's posts by keyword across its whole history: post link, text, time and views.",
        description:
            "Search one public Telegram channel's posts by keyword across its whole history: post link, text, time and views.",
        docsUrl: "https://getanyapi.com/api/telegram/channel-search",
        categories: ["telegram"],
    },
    endpoint: "/telegram.channel_search",
    request: { method: "POST", path: "/v1/run/telegram.channel_search" },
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
