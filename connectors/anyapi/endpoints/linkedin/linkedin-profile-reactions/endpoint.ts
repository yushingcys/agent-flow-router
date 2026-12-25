// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Profile Reactions",
        summary:
            "List the posts a LinkedIn member has reacted to - the reaction, its timestamp, and the full post it was made on with author and engagement.",
        description:
            "List the posts a LinkedIn member has reacted to - the reaction, its timestamp, and the full post it was made on with author and engagement.",
        docsUrl: "https://getanyapi.com/api/linkedin/profile-reactions",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.profile_reactions",
    request: { method: "POST", path: "/v1/run/linkedin.profile_reactions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0025 },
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
