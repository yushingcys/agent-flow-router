// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok User Search",
        summary:
            "Search TikTok accounts by keyword (handle, nickname, follower count) with cursor pagination.",
        description:
            "Search TikTok accounts by keyword (handle, nickname, follower count) with cursor pagination. A first page holds up to 30 accounts, depending on the source.",
        docsUrl: "https://getanyapi.com/api/tiktok/search-users",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.search_users",
    request: { method: "POST", path: "/v1/run/tiktok.search_users" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00035 },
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
