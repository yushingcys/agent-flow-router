// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI RedNote (Xiaohongshu) User Search",
        summary:
            "Search RedNote (Xiaohongshu) users by keyword and return normalized user records with pagination.",
        description:
            "Search RedNote (Xiaohongshu) users by keyword and return normalized user records with pagination.",
        docsUrl: "https://getanyapi.com/api/rednote/search-users",
        categories: ["xiaohongshu"],
    },
    endpoint: "/rednote.search_users",
    request: { method: "POST", path: "/v1/run/rednote.search_users" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.012 },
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
