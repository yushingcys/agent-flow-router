// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Threads User Posts",
        summary:
            "List a Threads user's recent public posts by username, one page per call (typically 10 to 15): text, engagement counts, and post URLs.",
        description:
            "List a Threads user's recent public posts by username, one page per call (typically 10 to 15): text, engagement counts, and post URLs. Pass nextCursor back as cursor for older posts when it is not null. There is no date filter, and an older pinned post may appear first.",
        docsUrl: "https://getanyapi.com/api/threads/user-posts",
        categories: ["threads"],
    },
    endpoint: "/threads.user_posts",
    request: { method: "POST", path: "/v1/run/threads.user_posts" },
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
