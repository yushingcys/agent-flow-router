// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub User Followers",
        summary:
            "List a GitHub user's followers by handle (each follower's login, type, avatar, and profile URL) with pagination.",
        description:
            "List a GitHub user's followers by handle (each follower's login, type, avatar, and profile URL) with pagination.",
        docsUrl: "https://getanyapi.com/api/github/user-followers",
        categories: ["github"],
    },
    endpoint: "/github.user_followers",
    request: { method: "POST", path: "/v1/run/github.user_followers" },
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
