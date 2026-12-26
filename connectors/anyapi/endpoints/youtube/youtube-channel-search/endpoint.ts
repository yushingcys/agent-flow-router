// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Search Within Channel",
        summary:
            "Search one YouTube channel's videos by keyword (title, views, length, publish time), by channel handle or channel ID.",
        description:
            "Search one YouTube channel's videos by keyword (title, views, length, publish time), by channel handle or channel ID.",
        docsUrl: "https://getanyapi.com/api/youtube/channel-search",
        categories: ["youtube"],
        notes: ["Send exactly one of: handle, channelId."],
    },
    endpoint: "/youtube.channel_search",
    request: { method: "POST", path: "/v1/run/youtube.channel_search" },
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
