// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Post Comments",
        summary:
            "List the comments on a Reddit post by URL (author, body, score, timestamp, parent comment), page by page.",
        description:
            "List the comments on a Reddit post by URL (author, body, score, timestamp, parent comment), page by page. Pages go through the post's top-level comments, in the order Reddit shows for the post or by score, depending on the source, and nextCursor is null only once every top-level comment has been returned. Some replies may come inline, carrying the parentId of the comment they answer; for all replies under a comment, use reddit.comment_replies.",
        docsUrl: "https://getanyapi.com/api/reddit/post-comments",
        categories: ["reddit"],
        notes: ["Send at least one of: url, id."],
    },
    endpoint: "/reddit.post_comments",
    request: { method: "POST", path: "/v1/run/reddit.post_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00053 },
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
