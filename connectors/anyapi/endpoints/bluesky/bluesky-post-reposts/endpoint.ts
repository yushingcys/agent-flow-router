// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Post Reposts",
        summary:
            "List the accounts that reposted a Bluesky post, by post URL: handle, DID, display name and avatar.",
        description:
            "List the accounts that reposted a Bluesky post, by post URL: handle, DID, display name and avatar.",
        docsUrl: "https://getanyapi.com/api/bluesky/post-reposts",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.post_reposts",
    request: { method: "POST", path: "/v1/run/bluesky.post_reposts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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
