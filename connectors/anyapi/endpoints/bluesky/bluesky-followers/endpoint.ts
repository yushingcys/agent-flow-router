// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Followers",
        summary:
            "List the accounts that follow a Bluesky account, newest first, by handle: handle, DID, display name, bio and avatar.",
        description:
            "List the accounts that follow a Bluesky account, newest first, by handle: handle, DID, display name, bio and avatar.",
        docsUrl: "https://getanyapi.com/api/bluesky/followers",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.followers",
    request: { method: "POST", path: "/v1/run/bluesky.followers" },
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
