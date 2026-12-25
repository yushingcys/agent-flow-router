// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Followers",
        summary:
            "List the followers of any public Instagram account by username: follower usernames, names, and profile details.",
        description:
            "List the followers of any public Instagram account by username: follower usernames, names, and profile details. Pass nextCursor back as cursor to page through the list. Verified accounts usually return only one page of about 50; set fullCoverage to get more of them (about 80 to 100 in tests), billed per page at a higher price. A long list can end before the count shown on the profile. From December 27, 2026, 12:00 UTC, a request that names no `source` and does not set fullCoverage costs $1.88 per 1,000 calls instead of $1.73.",
        docsUrl: "https://getanyapi.com/api/instagram/followers",
        categories: ["instagram"],
    },
    endpoint: "/instagram.followers",
    request: { method: "POST", path: "/v1/run/instagram.followers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00173 },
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
