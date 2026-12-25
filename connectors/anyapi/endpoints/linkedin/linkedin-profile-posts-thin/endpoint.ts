// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile Posts (basic)",
        summary:
            "Fetch recent public LinkedIn profile posts with portable identity, author, engagement, article, image, video, and repost fields.",
        description:
            "Fetch recent public LinkedIn profile posts with portable identity, author, engagement, article, image, video, and repost fields.",
        docsUrl: "https://getanyapi.com/api/linkedin/profile-posts-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.profile_posts_thin",
    request: { method: "POST", path: "/v1/run/linkedin.profile_posts_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.004 },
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
