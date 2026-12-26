// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI RedNote (Xiaohongshu) Note Comments",
        summary:
            "List comments on a RedNote (Xiaohongshu) note and return normalized comment records with pagination.",
        description:
            "List comments on a RedNote (Xiaohongshu) note and return normalized comment records with pagination.",
        docsUrl: "https://getanyapi.com/api/rednote/note-comments",
        categories: ["xiaohongshu"],
    },
    endpoint: "/rednote.note_comments",
    request: { method: "POST", path: "/v1/run/rednote.note_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.01 },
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
