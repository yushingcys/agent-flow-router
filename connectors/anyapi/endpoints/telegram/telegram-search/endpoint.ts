// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Telegram Search",
        summary:
            "Search public Telegram channel posts by keyword across all channels Telegram indexes: post link, text, time, views and the channel that posted it.",
        description:
            "Search public Telegram channel posts by keyword across all channels Telegram indexes: post link, text, time, views and the channel that posted it.",
        docsUrl: "https://getanyapi.com/api/telegram/search",
        categories: ["telegram"],
    },
    endpoint: "/telegram.search",
    request: { method: "POST", path: "/v1/run/telegram.search" },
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
